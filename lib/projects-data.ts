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
    gallery: [
      'https://images.pexels.com/photos/6771985/pexels-photo-6771985.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3183183/pexels-photo-3183183.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    role: 'Lead Full-Stack Engineer',
    duration: '4 Months',
    challenges: 'Optimizing Kafka consumer group rebalancing and handling 2M+ daily events with sub-second latency across global regions.',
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
      'Catch 67% of bugs before human review',
      'Adopted by 200+ engineering teams',
      '4.8/5 developer satisfaction score',
    ],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/alexmorgan/devpulse',
    image: 'https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=800',
    gallery: [
      'https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    role: 'ML Engineer & Backend Architect',
    duration: '6 Months',
    challenges: 'Designing a robust RAG pipeline that could accurately interpret specialized coding standards and provide context-aware suggestions.',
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
    gallery: [
      'https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2422265/pexels-photo-2422265.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/917511/pexels-photo-917511.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    role: 'Mobile UI/UX & Backend Lead',
    duration: '5 Months',
    challenges: 'Implementing robust offline sync and tile-based map caching without compromising mobile battery performance.',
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
    gallery: [
      'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2267245/pexels-photo-2267245.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    role: 'Open Source Creator',
    duration: 'Ongoing',
    challenges: 'Optimizing Puppeteer instances to run within strict edge function memory limits (50MB) while maintaining fast render times.',
    featured: false,
  },
];
