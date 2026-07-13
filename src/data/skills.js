/**
 * Centralized Skills Data
 * Categorized and equipped with descriptions, levels, and project cross-references.
 */
export const skillsData = {
  programming: [
    { name: 'Python', level: 'Advanced', description: 'Primary language used for script automation, AI/ML setups, and backend services.', projectsCount: 4, icon: 'Terminal' },
    { name: 'Java', level: 'Intermediate', description: 'Object-oriented programming, data structures, and core academic projects.', projectsCount: 2, icon: 'Coffee' },
    { name: 'JavaScript', level: 'Advanced', description: 'Core web scripting, interactive interfaces, dynamic logic, and async actions.', projectsCount: 6, icon: 'Cpu' },
    { name: 'C', level: 'Intermediate', description: 'Systems level fundamentals, memory controls, and embedded algorithms.', projectsCount: 1, icon: 'Code' },
    { name: 'C++', level: 'Intermediate', description: 'Advanced object oriented logic, software speed optimization, and data structures.', projectsCount: 1, icon: 'Code2' }
  ],
  frontend: [
    { name: 'React', level: 'Advanced', description: 'Building highly reusable visual systems, state stores, hooks, and routing pipelines.', projectsCount: 5, icon: 'Layers' },
    { name: 'HTML5', level: 'Advanced', description: 'Semantic structure, metadata SEO, browser controls, and core accessibility fields.', projectsCount: 8, icon: 'FileCode' },
    { name: 'CSS3', level: 'Advanced', description: 'Layout styling, media breakpoints, keyframe movements, and custom visual layers.', projectsCount: 8, icon: 'Sliders' },
    { name: 'Tailwind CSS', level: 'Advanced', description: 'Utility-first rapid UI crafting, theme variables, and grid/flex styling.', projectsCount: 6, icon: 'Wind' },
    { name: 'Vite', level: 'Advanced', description: 'Dev builds, dynamic bundler setups, hot module swaps, and static output compilation.', projectsCount: 4, icon: 'Zap' }
  ],
  backend: [
    { name: 'FastAPI', level: 'Advanced', description: 'High performance asynchronous Python REST API crafting, automatic documentation.', projectsCount: 3, icon: 'Shuffle' },
    { name: 'Express', level: 'Advanced', description: 'Standard lightweight backend routing, middlewares, and cookie parsing.', projectsCount: 4, icon: 'Server' },
    { name: 'REST APIs', level: 'Advanced', description: 'Structured JSON standards, HTTP status protocols, pagination, and error layers.', projectsCount: 6, icon: 'Globe' }
  ],
  database: [
    { name: 'MongoDB', level: 'Intermediate', description: 'Flexible NoSQL document stores, aggregation pipelines, and JSON structures.', projectsCount: 3, icon: 'Database' },
    { name: 'MySQL', level: 'Intermediate', description: 'Relational table normalization, complex joins, primary index optimizations.', projectsCount: 2, icon: 'Database' },
    { name: 'Firebase', level: 'Intermediate', description: 'Serverless Firestore collections, quick authentication, and deployment setups.', projectsCount: 2, icon: 'Flame' }
  ],
  ai: [
    { name: 'OpenAI API', level: 'Intermediate', description: 'Integrating GPT models for advanced content creation and automated text parsing.', projectsCount: 1, icon: 'Sparkles' },
    { name: 'Google Gemini API', level: 'Advanced', description: 'Connecting high-speed multimodal reasoning, system prompts, and media processing.', projectsCount: 3, icon: 'BrainCircuit' },
    { name: 'Prompt Engineering', level: 'Advanced', description: 'Designing zero-shot, few-shot, and chain-of-thought system contexts.', projectsCount: 4, icon: 'Compass' }
  ],
  cloud: [
    { name: 'Render', level: 'Intermediate', description: 'Hosting microservice web apps, connecting dynamic background ports and databases.', projectsCount: 2, icon: 'Cloud' },
    { name: 'Vercel', level: 'Advanced', description: 'Serverless hosting optimized for fast client-side web static previews.', projectsCount: 5, icon: 'CloudLightning' }
  ],
  tools: [
    { name: 'VS Code', level: 'Advanced', description: 'Modern IDE customizations, active debugging, and terminal control integration.', projectsCount: 10, icon: 'AppWindow' },
    { name: 'Git', level: 'Advanced', description: 'Local version tracking, merging branches, staging commits, and rollbacks.', projectsCount: 10, icon: 'GitBranch' },
    { name: 'GitHub', level: 'Advanced', description: 'Public code sharing, issues management, pull requests, and automated workflows.', projectsCount: 10, icon: 'Github' },
    { name: 'Figma', level: 'Intermediate', description: 'Wireframing layouts, extracting spacing metrics, and exporting graphic SVGs.', projectsCount: 3, icon: 'PenTool' },
    { name: 'Postman', level: 'Advanced', description: 'Simulating REST requests, header payload tests, and automating API validation scripts.', projectsCount: 5, icon: 'Send' }
  ],
  softSkills: [
    { name: 'Problem Solving', level: 'Expert', description: 'Approaching technical bottlenecks methodically to resolve complex software blocks.', icon: 'HelpCircle' },
    { name: 'Communication', level: 'Advanced', description: 'Sharing technical concepts clearly with peers, faculty, and business clients.', icon: 'MessageCircle' },
    { name: 'Team Work', level: 'Advanced', description: 'Working in collaborative environments, managing tasks, and reviewing code contributions.', icon: 'Users' },
    { name: 'Continuous Learning', level: 'Expert', description: 'Dedication to picking up brand-new technical stacks and development methodologies.', icon: 'BookOpen' }
  ],
  currentlyLearning: [
    { name: 'Advanced React', topic: 'Performance Tuning', description: 'Exploring hook memoization, state stores, and bundle sizing optimizations.' },
    { name: 'AI Engineering', topic: 'RAG & LangChain', description: 'Connecting multi-node chains, Vector stores, and contextual AI workflows.' },
    { name: 'Cloud Computing', topic: 'Docker & Kubernetes', description: 'Containerizing services and automating container cluster balances.' }
  ]
};

export const featuredSkills = [
  { name: 'Python', category: 'Programming', level: 'Advanced', description: 'Primary language used for script automation, AI/ML setups, and backend services.', projectsCount: 4, icon: 'Terminal' },
  { name: 'React', category: 'Frontend', level: 'Advanced', description: 'Building highly reusable visual systems, state stores, hooks, and routing pipelines.', projectsCount: 5, icon: 'Layers' },
  { name: 'FastAPI', category: 'Backend', level: 'Advanced', description: 'High performance asynchronous Python REST API crafting, automatic documentation.', projectsCount: 3, icon: 'Shuffle' },
  { name: 'MongoDB', category: 'Database', level: 'Intermediate', description: 'Flexible NoSQL document stores, aggregation pipelines, and JSON structures.', projectsCount: 3, icon: 'Database' },
  { name: 'JavaScript', category: 'Programming', level: 'Advanced', description: 'Core web scripting, interactive interfaces, dynamic logic, and async actions.', projectsCount: 6, icon: 'Cpu' },
  { name: 'Git', category: 'Tools', level: 'Advanced', description: 'Local version tracking, merging branches, staging commits, and rollbacks.', projectsCount: 10, icon: 'GitBranch' },
  { name: 'Vercel', category: 'Cloud', level: 'Advanced', description: 'Serverless hosting optimized for fast client-side web static previews.', projectsCount: 5, icon: 'CloudLightning' },
  { name: 'Google Gemini', category: 'AI', level: 'Advanced', description: 'Connecting high-speed multimodal reasoning, system prompts, and media processing.', projectsCount: 3, icon: 'BrainCircuit' }
];

export const learningRoadmap = [
  { id: 1, title: 'Python Mastery', target: 'Deep AI Algorithms', description: 'Advanced mathematical structures, statistical profiling, and customized local models.' },
  { id: 2, title: 'Advanced React', target: 'Architecture & Render Tuning', description: 'Mastering concurrent rendering, server components, SEO caching, and memory leak analysis.' },
  { id: 3, title: 'FastAPI Ecosystem', target: 'Enterprise REST standards', description: 'Asynchronous dependency injections, background workers, and automated test coverages.' },
  { id: 4, title: 'Cloud Computing', target: 'Infrastructure Operations', description: 'Understanding virtual machine orchestration, virtual networks, and scalable firewalls.' },
  { id: 5, title: 'Docker', target: 'Container Portability', description: 'Isolating operating systems, writing minimal multi-stage Dockerfiles, and managing volumes.' },
  { id: 6, title: 'System Design', target: 'Scalable Architecture', description: 'Monolithic vs microservice partitions, message queues, memory caching layers, and load balancers.' },
  { id: 7, title: 'Artificial Intelligence', target: 'Intelligent System Layers', description: 'Building custom fine-tuned transformer networks and designing Retrieval Augmented Generation (RAG).' },
  { id: 8, title: 'Full Stack AI Engineering', target: 'Unified Intelligence', description: 'Developing web portals governed by autonomous multi-agent task networks.' }
];

