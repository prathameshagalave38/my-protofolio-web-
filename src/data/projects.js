/**
 * Centralized Projects Data
 * Drives all project grids, filtering, sorting, and detail views.
 */
export const projectsData = [
  {
    id: 1,
    slug: 'python-ai-chatbot',
    title: 'IntellectBot: Python AI Chatbot',
    category: 'AI', // Options: 'Web Development', 'AI', 'Python', 'Frontend', 'Backend', 'Full Stack'
    description: 'An advanced conversational AI assistant built with Python and Gemini API with web integration.',
    longDescription: 'IntellectBot is a state-of-the-art conversational agent designed to run locally or as a microservice. It leverages the latest LLMs via Google Gemini API and features custom memory, contextual awareness, and advanced prompt engineering parameters.',
    technologies: ['Python', 'FastAPI', 'Google Gemini API', 'React', 'Tailwind CSS'],
    githubURL: 'https://github.com/prathameshagalave/python-ai-chatbot',
    liveDemoURL: 'https://intellectbot-demo.vercel.app',
    screenshots: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60', // Placeholder
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=60'
    ],
    features: [
      { iconName: 'MessageSquare', title: 'Contextual Memory', description: 'Remembers user queries throughout the conversation.' },
      { iconName: 'Cpu', title: 'Gemini Engine', description: 'Uses Gemini 2.5 Flash for high-speed smart responses.' },
      { iconName: 'Code2', title: 'Code Formatting', description: 'Outputs neatly structured markdown code snippets.' }
    ],
    architectureImage: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=60',
    challenges: [
      { problem: 'Managing chat history state across sessions without overhead.', solution: 'Implemented client-side browser caching paired with custom backend memory nodes.', learning: 'Learned the nuances of session caching and state restoration.' }
    ],
    futureImprovements: [
      'Implement Vector Database (RAG) for localized search.',
      'Add voice-to-text integration for vocal prompts.',
      'Dockerize the API server for one-command deployment.'
    ],
    projectStatus: 'Completed', // 'Completed', 'In Progress', 'Planned'
    completionDate: '2026-05',
    isFeatured: true
  },
  {
    id: 2,
    slug: 'e-commerce-backend',
    title: 'ShopSphere: High-Performance E-Commerce API',
    category: 'Backend',
    description: 'Robust RESTful API supporting multi-vendor inventory, user auth, and payment gateway integration.',
    longDescription: 'ShopSphere API is a fully scalable backend solution constructed to handle high-traffic online storefronts. Designed using MVC pattern, it provides complete security controls, transaction logs, and real-time stock sync.',
    technologies: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Stripe'],
    githubURL: 'https://github.com/prathameshagalave/shopsphere-api',
    liveDemoURL: 'https://shopsphere-api.render.com',
    screenshots: [
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60'
    ],
    features: [
      { iconName: 'Shield', title: 'JWT Authentication', description: 'Secures sensitive endpoints with tokens and role-based clearance.' },
      { iconName: 'CreditCard', title: 'Stripe Gateway', description: 'Secure checkout pipeline with error-resilient payment handling.' },
      { iconName: 'Activity', title: 'Rate Limiting', description: 'Prevents spam and DDoS attacks using Redis metrics.' }
    ],
    architectureImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=60',
    challenges: [
      { problem: 'Race conditions during inventory checkout for hot items.', solution: 'Utilized database level atomic operators and multi-transaction isolation checks.', learning: 'Mastered transaction safety and ACID compliance inside MongoDB.' }
    ],
    futureImprovements: [
      'Migrate databases to PostgreSQL for relational reliability.',
      'Integrate GraphQL for flexible query fetching.',
      'Add serverless functions for image compression on upload.'
    ],
    projectStatus: 'Completed',
    completionDate: '2026-03',
    isFeatured: true
  },
  {
    id: 3,
    slug: 'developer-portfolio-website',
    title: 'Personal Premium Portfolio',
    category: 'Frontend',
    description: 'An elegant, extremely high-performance frontend displaying professional details and assets.',
    longDescription: 'This portfolio serves as a hub of all professional developer activities. It is built using React, Vite, and Tailwind CSS, featuring sleek transitions, full responsive flexibility, and multilingual support.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router'],
    githubURL: 'https://github.com/prathameshagalave/portfolio',
    liveDemoURL: 'https://prathameshagalave.vercel.app',
    screenshots: [
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=60'
    ],
    features: [
      { iconName: 'Moon', title: 'Dual Theme', description: 'Seamless transitions between eye-comfortable dark and pure light modes.' },
      { iconName: 'Globe', title: 'Multilingual Integration', description: 'Instantly toggle content between English and Marathi.' },
      { iconName: 'Zap', title: 'Optimal Performance', description: 'Achieves blazing fast load times under 3 seconds using lazy loading.' }
    ],
    architectureImage: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=60',
    challenges: [
      { problem: 'Preventing frame rate drops during particle canvas renders on mobile.', solution: 'Added performance-friendly responsive scaling to the tsparticles config.', learning: 'Learned the importance of matching visual density with system CPU limits.' }
    ],
    futureImprovements: [
      'Integrate an automated CMS for drafting new blog posts.',
      'Add interactive 3D WebGL scenes for background textures.',
      'Connect dynamic real-time visitor logs via serverless database.'
    ],
    projectStatus: 'In Progress',
    completionDate: '2026-07',
    isFeatured: true
  }
];
