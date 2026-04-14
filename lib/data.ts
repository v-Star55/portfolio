export const personalInfo = {
  name: 'Vaibhav Chauhan',
  title: 'Software Engineer',
  subtitle: 'I build fast, scalable, and beautiful digital experiences',
  about:
    "Computer Science undergraduate with hands-on experience in full-stack and mobile development, building scalable, user-centric applications using JavaScript, React, React Native, Node.js, Next.js, TypeScript, and MongoDB. Strong in RESTful APIs, modern UI frameworks, and clean, maintainable code, with a continuous drive to learn and adapt to emerging technologies. Passionate about solving real-world problems and delivering high-performance, production-ready applications. Naturally curious to learn new things and adapt to emerging technologies.",
  phone: '+91 8287994805',
  email: 'vaibhavchauhanrajput74321@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vaibhav-chauhan-6aaa46244',
  github: 'https://github.com/v-Star55',
  resumeUrl: '/vaibhavResume.pdf',
  location: 'Noida, Uttar Pradesh',
};

export const experiences = [
  {
    company: 'Hestabit Technologies Pvt. Ltd.',
    role: 'Trainee Software Engineer',
    period: 'Oct 2025 — Present',
    description:
      'Working on real-world industry projects, developing and enhancing full-stack web applications using the MERN stack and Next.js. Contributing to API integration, clean code practices, and collaborative workflows including code reviews.',
    tech: ['React', 'Next.js', 'Node.js', 'Express', 'MongoDB'],
    logo: '💻',
  },
  {
    company: 'Mirketa Software Pvt. Ltd.',
    role: 'Software Engineer Trainee',
    period: 'Feb 2025 — Sep 2025',
    description:
      'Gained hands-on experience in Salesforce Administration and Development (Apex, LWC, Aura, Triggers, Flows). Contributed to Mirketa’s flagship product Elixir, a healthcare-focused Salesforce application for RCM (Revenue Cycle Management), by developing new features and enhancing modules.',
    tech: ['Salesforce', 'Apex', 'LWC', 'Aura', 'JavaScript'],
    logo: '☁️',
  },
];

export const education = [
  {
    institution: 'University of California, Berkeley',
    degree: 'B.S. Computer Science',
    period: '2014 — 2018',
    description:
      'Graduated with honors. Focus on distributed systems, algorithms, and human-computer interaction. Senior thesis on optimizing consensus algorithms in distributed networks.',
    achievements: ['Dean\'s List (3 years)', 'Hackathon Winner × 4', 'CS Teaching Assistant'],
    logo: '🎓',
  },
  {
    institution: 'AWS Certification',
    degree: 'AWS Certified Solutions Architect — Professional',
    period: '2022',
    description:
      'Achieved professional-level certification in AWS cloud architecture, covering high-availability systems, security, and cost optimization strategies.',
    achievements: ['Score: 892/1000', 'Top 5% globally'],
    logo: '☁️',
  },
];

export const certificates = [
  { title: 'AWS Certified Solutions Architect – Professional', org: 'Amazon Web Services', year: '2022', badge: '☁️', description: 'Professional-level certification in AWS cloud architecture covering high-availability systems, security, and cost optimization.' },
  { title: 'Meta Front-End Developer', org: 'Meta / Coursera', year: '2023', badge: '⚛️', description: 'Professional certificate covering React, responsive design, UI/UX principles, and front-end testing.' },
  { title: 'Google Cloud Professional', org: 'Google', year: '2021', badge: '🌐', description: 'Cloud engineering certification spanning compute, networking, storage, and DevOps practices on GCP.' },
];

export const projects = [
  {
    id: 'payflow',
    title: 'PayFlow',
    tagline: 'Real-time payment analytics platform',
    category: 'Fintech',
    problem:
      'A payment processor needed real-time visibility into transaction health, fraud patterns, and merchant performance across 50+ countries. Existing tooling had 15-minute data delays causing missed fraud events.',
    approach:
      'Built an event-driven pipeline using Kafka and WebSockets to stream transaction data with <500ms latency. Designed a custom time-series data model in TimescaleDB for efficient aggregation queries. Created an interactive dashboard with drill-down capabilities.',
    tech: ['React', 'TypeScript', 'Node.js', 'Kafka', 'TimescaleDB', 'WebSockets', 'Redis', 'Docker'],
    learned:
      'Learned the nuances of event sourcing at scale. Discovered that Kafka consumer group rebalancing can cause subtle data gaps — solved with idempotent consumers and careful offset management.',
    results: [
      'Reduced fraud detection latency from 15 min to under 30 seconds',
      '$2.3M in prevented fraud in first 3 months',
      '99.97% uptime over 12 months',
      'Handling 2M+ events per day',
    ],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/alexmorgan/payflow',
    image: 'https://images.pexels.com/photos/6771985/pexels-photo-6771985.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true,
  },
  {
    id: 'devpulse',
    title: 'DevPulse',
    tagline: 'AI-powered code review assistant',
    category: 'Developer Tools',
    problem:
      'Development teams were spending 30%+ of engineering time on code reviews, with inconsistent feedback quality and long review cycles blocking shipping velocity.',
    approach:
      'Integrated GPT-4 with a custom RAG pipeline trained on the team\'s codebase and coding standards. Built a GitHub App that automatically reviews PRs and flags issues before human review.',
    tech: ['Next.js', 'Python', 'FastAPI', 'OpenAI', 'Pinecone', 'PostgreSQL', 'GitHub API'],
    learned:
      'RAG (Retrieval-Augmented Generation) quality depends heavily on chunking strategy. Semantic chunking by function/class boundaries outperformed naive token-based splitting by 40% on our benchmarks.',
    results: [
      'Cut average PR review time from 4 hours to 45 minutes',
      'Caught 67% of bugs before human review',
      'Adopted by 200+ engineering teams',
      '4.8/5 developer satisfaction score',
    ],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/alexmorgan/devpulse',
    image: 'https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true,
  },
  {
    id: 'trailblaze',
    title: 'TrailBlaze',
    tagline: 'Offline-first hiking & trail app',
    category: 'Mobile',
    problem:
      'Hikers in remote areas couldn\'t access navigation or trail data without cell service. Existing apps required constant internet, making them unreliable in the backcountry.',
    approach:
      'Built a React Native app with local-first architecture using SQLite and background sync. Implemented tile-based map caching with intelligent prefetching based on planned routes. Used a conflict-free CRDT approach for offline data merging.',
    tech: ['React Native', 'Expo', 'SQLite', 'MapLibre', 'Node.js', 'PostGIS'],
    learned:
      'Building offline-first is a fundamental architecture decision, not an afterthought. CRDTs are powerful but the learning curve for edge cases (especially deletion conflicts) is steep.',
    results: [
      '50K+ downloads in first 6 months',
      '4.9 App Store rating (3,200+ reviews)',
      'Works 100% offline after initial download',
      'Featured in "Apps We Love" by Apple',
    ],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/alexmorgan/trailblaze',
    image: 'https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: false,
  },
  {
    id: 'opengraph',
    title: 'OGCraft',
    tagline: 'Dynamic Open Graph image generator',
    category: 'Open Source',
    problem:
      'Teams building content platforms needed dynamic, branded social preview images for every page, but solutions were either expensive SaaS tools or complex self-hosted setups.',
    approach:
      'Built a Vercel Edge Function that renders HTML/CSS templates to PNG using Puppeteer, with an intelligent caching layer using edge KV storage. Created a drag-and-drop template editor.',
    tech: ['Next.js', 'TypeScript', 'Puppeteer', 'Edge Functions', 'Vercel KV', 'Tailwind CSS'],
    learned:
      'Edge Functions have a 50MB memory limit that Puppeteer barely fits in. Learned to lazy-load fonts and assets, and to aggressively pre-warm cold starts for consistent performance.',
    results: [
      '1,200+ GitHub stars in 3 months',
      'Used by 800+ projects',
      'Average render time: 120ms',
      'Zero-config setup praised by HN community',
    ],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/alexmorgan/ogcraft',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: false,
  },
];

export const techStack = [
  // Languages & Frameworks
  { name: 'Java', level: 85, category: 'Language', icon: '☕' },
  { name: 'JavaScript', level: 95, category: 'Language', icon: '🟨' },
  { name: 'TypeScript', level: 92, category: 'Language', icon: '🔷' },
  { name: 'Node.js', level: 90, category: 'Backend', icon: '🟢' },
  { name: 'React', level: 95, category: 'Frontend', icon: '⚛️' },
  { name: 'React Native', level: 88, category: 'Mobile', icon: '📱' },
  { name: 'Next.js', level: 93, category: 'Frontend', icon: '▲' },
  
  // Databases & APIs
  { name: 'RESTful APIs', level: 90, category: 'API', icon: '🌐' },
  { name: 'MongoDB', level: 88, category: 'Database', icon: '🍃' },
  { name: 'MySQL', level: 85, category: 'Database', icon: '🐬' },
  { name: 'PostgreSQL', level: 86, category: 'Database', icon: '🐘' },
  
  // DevOps & Infrastructure
  { name: 'Docker', level: 82, category: 'DevOps', icon: '🐳' },
  { name: 'Kubernetes', level: 75, category: 'DevOps', icon: '⎈' },
  { name: 'Jenkins', level: 78, category: 'DevOps', icon: '🏗️' },
  { name: 'AWS', level: 80, category: 'Cloud', icon: '☁️' },
  
  // Tools & Workflows
  { name: 'Git', level: 92, category: 'Tool', icon: '🌿' },
  { name: 'GitHub Actions', level: 85, category: 'DevOps', icon: '🤖' },
  
  // UI / UX
  { name: 'Tailwind CSS', level: 95, category: 'Frontend', icon: '🎨' },
  { name: 'Material UI', level: 88, category: 'Frontend', icon: '💠' },
  { name: 'Shadcn UI', level: 92, category: 'Frontend', icon: '🔘' },
  { name: 'Figma', level: 80, category: 'Design', icon: '🎨' },
];

export const techCategories = ['All', 'Language', 'Frontend', 'Backend', 'Mobile', 'API', 'Database', 'DevOps', 'Cloud', 'Tool', 'Design'];
