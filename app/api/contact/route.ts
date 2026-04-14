import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email and message are required' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
    }

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const { error: dbError } = await supabase.from('contact_messages').insert([
      { name, email, subject: subject || '', message }
    ]);

    if (dbError) {
      console.error('DB error:', dbError);
      return NextResponse.json({ error: 'Failed to save message' }, { status: 500 });
    }

    try {
      if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
        const nodemailer = await import('nodemailer');
        const transporter = nodemailer.default.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT) || 587,
          secure: false,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        await transporter.sendMail({
          from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
          to: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
          subject: `New Contact: ${subject || 'Portfolio message'} from ${name}`,
          html: `
            <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#0a0a0a;color:#fff;border-radius:12px;border:1px solid #1a1a1a">
              <h2 style="color:#22d3ee;margin-top:0">New message from your portfolio</h2>
              <table style="width:100%;border-collapse:collapse">
                <tr><td style="padding:8px 0;color:#a1a1aa;font-size:14px">Name</td><td style="padding:8px 0;font-size:14px">${name}</td></tr>
                <tr><td style="padding:8px 0;color:#a1a1aa;font-size:14px">Email</td><td style="padding:8px 0;font-size:14px"><a href="mailto:${email}" style="color:#22d3ee">${email}</a></td></tr>
                <tr><td style="padding:8px 0;color:#a1a1aa;font-size:14px">Subject</td><td style="padding:8px 0;font-size:14px">${subject || '—'}</td></tr>
              </table>
              <div style="margin-top:16px;padding:16px;background:#111;border-radius:8px;border:1px solid #1a1a1a">
                <p style="color:#a1a1aa;font-size:12px;margin:0 0 8px;text-transform:uppercase;letter-spacing:0.1em">Message</p>
                <p style="margin:0;font-size:15px;line-height:1.6">${message.replace(/\n/g, '<br>')}</p>
              </div>
            </div>
          `,
        });
      }
    } catch (emailErr) {
      console.error('Email error (non-fatal):', emailErr);
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Contact route error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
