/*
  # Portfolio Site Tables

  1. New Tables
    - `blog_posts` - Micro-blog/notes entries
      - `id` (uuid, primary key)
      - `title` (text) - Post title
      - `slug` (text, unique) - URL-friendly identifier
      - `content` (text) - Post content/body
      - `excerpt` (text) - Short preview
      - `tags` (text[]) - Array of tags
      - `published` (boolean) - Whether post is visible
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    - `contact_messages` - Contact form submissions
      - `id` (uuid, primary key)
      - `name` (text) - Sender name
      - `email` (text) - Sender email
      - `subject` (text) - Message subject
      - `message` (text) - Message body
      - `read` (boolean) - Whether message has been read
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - blog_posts: public SELECT for published posts, no public INSERT/UPDATE/DELETE
    - contact_messages: public INSERT only, no SELECT for anonymous users
*/

CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  content text NOT NULL DEFAULT '',
  excerpt text NOT NULL DEFAULT '',
  tags text[] DEFAULT '{}',
  published boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read published posts"
  ON blog_posts FOR SELECT
  TO anon
  USING (published = true);

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL DEFAULT '',
  message text NOT NULL,
  read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact messages"
  ON contact_messages FOR INSERT
  TO anon
  WITH CHECK (
    length(name) > 0 AND
    length(email) > 0 AND
    length(message) > 0
  );

INSERT INTO blog_posts (title, slug, content, excerpt, tags, published) VALUES
(
  'How Expo Push Notifications Actually Work',
  'expo-push-notifications-explained',
  'When I first started with Expo push notifications, I thought it was as simple as calling a function. It''s not.

## The Flow

1. Your app registers with Expo''s push notification service
2. Expo gives you a token (ExponentPushToken)
3. You store this token on your server
4. When you want to send a notification, you call Expo''s API with the token
5. Expo talks to APNs (Apple) or FCM (Google) on your behalf
6. The notification arrives on the device

## The Tricky Parts

**Credentials**: You need to properly configure your Apple Push Notification certificates and Google FCM keys. Missing this step means silent failures.

**Token freshness**: Tokens can expire or change. Always update them on app launch and handle invalid token errors gracefully.

**Background handling**: iOS and Android behave differently for background notifications. Test on real devices.

## What I Learned

Always log push notification errors and set up monitoring. Silent failures in push notifications are the worst kind of bug.',
  'When I first started with Expo push notifications, I thought it was as simple as calling a function. Here''s what actually happens under the hood.',
  ARRAY['React Native', 'Expo', 'Push Notifications', 'Mobile'],
  true
),
(
  'Common React Native Mistakes I Made',
  'react-native-mistakes',
  'After building several React Native apps, here are the mistakes I wish someone had warned me about.

## 1. Ignoring Platform Differences

Not everything works the same on iOS and Android. Shadow props are different, keyboard behavior is different, and navigation gestures feel different. Always test on both platforms.

## 2. Overusing useState

I used to have 10+ useState hooks in a single component. The logic became impossible to follow. Learn useReducer early.

## 3. Not Memoizing Expensive Operations

React Native re-renders can be expensive on the JS thread. useCallback and useMemo aren''t just nice-to-haves.

## 4. Ignoring the Bridge

The old architecture has a bridge between JS and native. Heavy operations on the JS thread cause dropped frames. Use InteractionManager and move heavy work off the main thread.

## 5. Not Using Hermes

Enable Hermes. It''s faster. Just do it.

## The Lesson

React Native rewards developers who understand the underlying platform. Don''t treat it as just another web framework.',
  'After building several React Native apps, here are the mistakes I wish someone had warned me about earlier in my journey.',
  ARRAY['React Native', 'JavaScript', 'Mobile Development', 'Tips'],
  true
),
(
  'Why I Switched from REST to tRPC',
  'rest-to-trpc',
  'I''ve been building APIs with REST for years. tRPC changed how I think about fullstack type safety.

## The Problem with REST + TypeScript

You define your API schema, write the handlers, then manually type the frontend fetches. Every time the backend changes, you update the types in two places. You inevitably miss one.

## Enter tRPC

tRPC lets you call server functions from the client as if they were local functions. The types flow from server to client automatically.

```typescript
// Server
const appRouter = router({
  getUser: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(({ input }) => {
      return db.user.findUnique({ where: { id: input.id } });
    }),
});

// Client - fully typed!
const user = await trpc.getUser.query({ id: "123" });
```

## When to Use It

tRPC shines in monorepos where frontend and backend are in the same repo. If you need a public API consumed by third parties, REST or GraphQL still makes more sense.

## Verdict

For internal fullstack TypeScript apps, tRPC is a game changer. For public APIs, REST remains the standard.',
  'I''ve been building REST APIs for years. Here''s why tRPC changed how I think about fullstack TypeScript development.',
  ARRAY['TypeScript', 'tRPC', 'API Design', 'Fullstack'],
  true
);
