/**
 * Centralized GitHub Profile, Repositories, and Development Roadmap Data
 * Ready for future GitHub API integrations
 */
export const githubProfile = {
  username: 'prathameshagalave',
  name: 'Prathamesh Agalave',
  avatarUrl: 'https://avatars.githubusercontent.com/u/104193393?v=4', // Direct high-resolution GitHub avatar
  bio: 'Computer Engineering Diploma Student | Python AI Developer & Full Stack Dev. Crafting production-grade Web Systems, intelligent AI Agents, and robust automation pipelines.',
  location: 'Pune, Maharashtra, India',
  website: 'https://prathameshagalave.dev',
  websiteLabel: 'prathameshagalave.dev',
  joinedDate: 'April 2022',
  followersCount: 156,
  followingCount: 64,
  repositoriesCount: 34,
  starsCount: 48,
  commitsCount: 842,
  contributionsCount: 1284,
  pullRequestsCount: 78,
  issuesCount: 32,
  contributionStreak: 42, // Active streak in days

  // Custom languages breakdown derived from stats
  topLanguages: [
    { name: 'Python', percentage: 45, color: '#3572A5' },
    { name: 'JavaScript', percentage: 30, color: '#f1e05a' },
    { name: 'TypeScript', percentage: 15, color: '#3178c6' },
    { name: 'HTML/CSS', percentage: 7, color: '#e34c26' },
    { name: 'Shell / Other', percentage: 3, color: '#89e051' }
  ],

  // 12-month activity grid placeholder block (53 weeks * 7 days)
  // Generates consistent elegant grid cells resembling a GitHub contribution calendar
  activityWeeks: Array.from({ length: 53 }, (_, weekIdx) => {
    return Array.from({ length: 7 }, (_, dayIdx) => {
      // Deterministic pseudo-randomness based on week and day index for stable rendering
      const hash = (weekIdx * 7 + dayIdx) % 13;
      let level = 0; // 0: empty, 1: low, 2: medium, 3: high, 4: very high
      if (hash === 1 || hash === 5) level = 1;
      else if (hash === 2 || hash === 8) level = 2;
      else if (hash === 3) level = 3;
      else if (hash === 11) level = 4;
      
      // Slightly higher density in middle months
      if (weekIdx > 15 && weekIdx < 38) {
        if (hash === 0 || hash === 6) level = Math.max(level, 1);
        if (hash === 4) level = Math.max(level, 3);
      }
      
      return {
        level,
        count: level === 0 ? 0 : level * 2 + ((weekIdx + dayIdx) % 2)
      };
    });
  })
};

export const githubRepositories = [
  {
    id: 'repo-1',
    name: 'python-ai-chatbot',
    description: 'An advanced context-aware AI chatbot integrating Gemini 2.5 Flash, FastAPI, LangChain, and chroma vector indexing. Implements conversation buffers, system prompting, and automatic context retrieval.',
    primaryLanguage: 'Python',
    languageColor: '#3572A5',
    technologies: ['Python', 'FastAPI', 'Gemini API', 'LangChain', 'ChromaDB', 'Docker'],
    stars: 12,
    forks: 4,
    lastUpdated: '2026-06-28',
    githubURL: 'https://github.com/prathameshagalave/python-ai-chatbot',
    liveDemoURL: 'https://ai-chatbot-demo.example.com',
    isFeatured: true,
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80', // Beautiful tech abstract
    status: 'Active',
    category: 'AI / ML'
  },
  {
    id: 'repo-2',
    name: 'shopsphere-e-commerce',
    description: 'A modern full stack microservice-based e-commerce platform. Designed with Node.js/Express backend, React-Vite client-side dashboard, MongoDB state engine, JWT authorization, and integrated Stripe payments gateway.',
    primaryLanguage: 'JavaScript',
    languageColor: '#f1e05a',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe', 'Tailwind CSS'],
    stars: 18,
    forks: 6,
    lastUpdated: '2026-05-14',
    githubURL: 'https://github.com/prathameshagalave/shopsphere-e-commerce',
    liveDemoURL: 'https://shopsphere-demo.example.com',
    isFeatured: true,
    thumbnail: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&auto=format&fit=crop&q=80', // E-commerce/tech dashboard
    status: 'Maintained',
    category: 'Full Stack'
  },
  {
    id: 'repo-3',
    name: 'fastapi-backend-boilerplate',
    description: 'Production-ready, highly modularized API boilerplate using FastAPI, PostgreSQL, SQLAlchemy ORM, and Alembic database migrations. Out-of-the-box support for OAuth2, role-based access management, and Pytest suites.',
    primaryLanguage: 'Python',
    languageColor: '#3572A5',
    technologies: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'Docker', 'JWT'],
    stars: 8,
    forks: 2,
    lastUpdated: '2026-07-02',
    githubURL: 'https://github.com/prathameshagalave/fastapi-backend-boilerplate',
    liveDemoURL: null,
    isFeatured: true,
    thumbnail: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=800&auto=format&fit=crop&q=80', // Modular code pattern
    status: 'Active',
    category: 'Backend'
  },
  {
    id: 'repo-4',
    name: 'developer-portfolio',
    description: 'Personal portfolio application featuring reactive typography pairings, dynamic localized routing, dark theme mesh gradients, custom canvas background particles, and responsive design systems.',
    primaryLanguage: 'TypeScript',
    languageColor: '#3178c6',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite', 'React Router'],
    stars: 14,
    forks: 3,
    lastUpdated: '2026-07-10',
    githubURL: 'https://github.com/prathameshagalave/developer-portfolio',
    liveDemoURL: 'https://prathameshagalave.dev',
    isFeatured: false,
    thumbnail: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800&auto=format&fit=crop&q=80', // Code display
    status: 'Completed',
    category: 'Frontend'
  },
  {
    id: 'repo-5',
    name: 'image-generation-agent',
    description: 'An AI assistant utility tool which connects Gemini models to local SDXL wrappers. Features responsive slider parameters, prompt enhancement, image generation logs, and dynamic local galleries.',
    primaryLanguage: 'Python',
    languageColor: '#3572A5',
    technologies: ['Python', 'Gemini API', 'PyTorch', 'Streamlit', 'Stable Diffusion'],
    stars: 9,
    forks: 1,
    lastUpdated: '2026-06-12',
    githubURL: 'https://github.com/prathameshagalave/image-generation-agent',
    liveDemoURL: null,
    isFeatured: false,
    thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop&q=80', // Creative AI art representation
    status: 'In Progress',
    category: 'AI / ML'
  },
  {
    id: 'repo-6',
    name: 'task-management-service',
    description: 'A light, high-performance distributed task queue system using Redis, Node.js, and BullMQ. Features email triggers on status changes, scheduled daily reports, and visual metrics dashboards.',
    primaryLanguage: 'TypeScript',
    languageColor: '#3178c6',
    technologies: ['Node.js', 'TypeScript', 'Redis', 'BullMQ', 'Nodemailer', 'Express'],
    stars: 6,
    forks: 2,
    lastUpdated: '2026-04-20',
    githubURL: 'https://github.com/prathameshagalave/task-management-service',
    liveDemoURL: null,
    isFeatured: false,
    thumbnail: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80', // Clock / dashboard abstract
    status: 'Archived',
    category: 'Backend'
  },
  {
    id: 'repo-7',
    name: 'react-native-finance-tracker',
    description: 'Mobile finance manager built on React Native. Supports real-time balance sheets, transaction categorization, multi-currency conversion APIs, and local AsyncStorage offline persistence.',
    primaryLanguage: 'JavaScript',
    languageColor: '#f1e05a',
    technologies: ['React Native', 'Expo', 'AsyncStorage', 'Recharts', 'NativeWind'],
    stars: 11,
    forks: 3,
    lastUpdated: '2026-05-30',
    githubURL: 'https://github.com/prathameshagalave/react-native-finance-tracker',
    liveDemoURL: null,
    isFeatured: false,
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80', // Financial chart
    status: 'Completed',
    category: 'Learning'
  },
  {
    id: 'repo-8',
    name: 'open-source-utility-library',
    description: 'A collection of optimized helper utilities for string formatting, mathematical algorithms, and array processing in JavaScript. Focused on clean documentation, high unit test coverage, and Zero-Dependencies.',
    primaryLanguage: 'JavaScript',
    languageColor: '#f1e05a',
    technologies: ['JavaScript', 'Jest', 'Babel', 'ESLint', 'NPM Package'],
    stars: 7,
    forks: 1,
    lastUpdated: '2026-07-08',
    githubURL: 'https://github.com/prathameshagalave/open-source-utility-library',
    liveDemoURL: 'https://www.npmjs.com/package/open-source-utility-library-placeholder',
    isFeatured: false,
    thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80', // Pure developer laptop view
    status: 'Open Source',
    category: 'Open Source'
  }
];

export const openSourceGoals = [
  {
    id: 'goal-1',
    title: 'Publish More Projects',
    description: 'Continually package internal scripts, tools, and research projects into well-documented public repositories with complete setup guides.',
    status: 'Completed',
    iconName: 'FolderPlus'
  },
  {
    id: 'goal-2',
    title: 'Contribute to Open Source',
    description: 'Review existing popular repositories in the Python AI and FastAPI ecosystem to submit bug fixes, pull requests, and documentation improvements.',
    status: 'In Progress',
    iconName: 'GitPullRequest'
  },
  {
    id: 'goal-3',
    title: 'Build Reusable Libraries',
    description: 'Convert custom, repetitive helper modules into formal npm packages or pip packages, providing streamlined developer utility without extra weight.',
    status: 'In Progress',
    iconName: 'Package'
  },
  {
    id: 'goal-4',
    title: 'Create AI Projects',
    description: 'Incorporate deep-learning architectures, localized retrieval-augmented generation models (RAG), and smart agentic microservices.',
    status: 'Planned',
    iconName: 'Sparkles'
  },
  {
    id: 'goal-5',
    title: 'Share Technical Knowledge',
    description: 'Write developer case studies, medium blog posts, and highly interactive readmes detailing deep systems learnings and bug-resolutions.',
    status: 'Planned',
    iconName: 'BookOpen'
  },
  {
    id: 'goal-6',
    title: 'Grow GitHub Community',
    description: 'Foster active project discussions, respond to open issues, accept community feedback, and establish a welcoming developer hub.',
    status: 'Planned',
    iconName: 'Users'
  }
];

export const languagesAndTechsList = [
  { name: 'Python', category: 'Backend / AI', score: 95 },
  { name: 'JavaScript', category: 'Frontend', score: 90 },
  { name: 'React', category: 'Frontend', score: 88 },
  { name: 'FastAPI', category: 'Backend', score: 85 },
  { name: 'MongoDB', category: 'Database', score: 80 },
  { name: 'HTML / CSS', category: 'Frontend', score: 92 },
  { name: 'Git & GitHub', category: 'Tools', score: 90 },
  { name: 'Vercel / Render', category: 'Tools', score: 85 }
];
