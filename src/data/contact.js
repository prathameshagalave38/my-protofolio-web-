/**
 * Centralized Contact Page Configurations & Data
 * Prepared for easy connection with an external backend, headless CMS, or EmailJS.
 */

export const contactBanner = {
  title: 'Contact Me',
  subtitle: "Let's discuss projects, internships, freelance opportunities, collaborations or simply connect."
};

export const contactOverview = [
  {
    id: 'internship',
    title: 'Available for Internship',
    description: 'Looking for Python, Full Stack, or AI Developer internship opportunities.',
    iconName: 'GraduationCap',
    colorClass: 'text-sky-400 bg-sky-500/10 border-sky-500/20'
  },
  {
    id: 'collaboration',
    title: 'Open to Collaboration',
    description: 'Eager to partner on open-source packages, libraries, or side-hustles.',
    iconName: 'Users',
    colorClass: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
  },
  {
    id: 'freelance',
    title: 'Freelance Projects',
    description: 'Available for Python script automations, custom APIs, and React development.',
    iconName: 'Briefcase',
    colorClass: 'text-amber-400 bg-amber-500/10 border-amber-500/20'
  },
  {
    id: 'response',
    title: 'Quick Response',
    description: 'Committed to replying within 12-24 hours for all professional inquiries.',
    iconName: 'Clock',
    colorClass: 'text-purple-400 bg-purple-500/10 border-purple-500/20'
  }
];

export const contactInfo = [
  {
    id: 'email',
    label: 'Email',
    value: 'prathameshagalave38@gmail.com',
    placeholder: 'prathameshagalave38@gmail.com',
    iconName: 'Mail',
    isCopyable: true,
    actionType: 'copy',
    url: 'mailto:prathameshagalave38@gmail.com'
  },
  {
    id: 'phone',
    label: 'Phone',
    value: '+91 93077 34812', // Placeholder contact number to be copied
    placeholder: '+91 93077 34812',
    iconName: 'Phone',
    isCopyable: true,
    actionType: 'copy',
    url: 'tel:+919307734812'
  },
  {
    id: 'location',
    label: 'Location',
    value: 'Nanded, Maharashtra, India',
    placeholder: 'Nanded, Maharashtra, India',
    iconName: 'MapPin',
    isCopyable: false,
    actionType: 'link',
    url: 'https://maps.google.com/?q=Nanded,Maharashtra,India'
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/prathameshagalave',
    placeholder: 'Prathamesh Agalave',
    iconName: 'Linkedin',
    isCopyable: false,
    actionType: 'link',
    url: 'https://linkedin.com/in/prathameshagalave'
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/prathameshagalave',
    placeholder: 'prathameshagalave',
    iconName: 'Github',
    isCopyable: false,
    actionType: 'link',
    url: 'https://github.com/prathameshagalave'
  },
  {
    id: 'instagram',
    label: 'Instagram',
    value: 'instagram.com/prathamesh_dev',
    placeholder: '@prathamesh_dev',
    iconName: 'Instagram',
    isCopyable: false,
    actionType: 'link',
    url: 'https://instagram.com/prathamesh_dev'
  },
  {
    id: 'portfolio',
    label: 'Portfolio',
    value: 'prathamesh.dev',
    placeholder: 'Prathamesh Agalave (AI Studio Dev)',
    iconName: 'Globe',
    isCopyable: false,
    actionType: 'link',
    url: '/'
  },
  {
    id: 'website',
    label: 'Blog Site',
    value: 'prathamesh.dev/blog',
    placeholder: 'Technical Dev Blog',
    iconName: 'BookOpen',
    isCopyable: false,
    actionType: 'link',
    url: '/blog'
  }
];

export const socialMediaCards = [
  {
    id: 'github',
    platform: 'GitHub',
    description: 'Explore my automation scripts, FastAPI microservice templates, and interactive React applications.',
    iconName: 'Github',
    url: 'https://github.com/prathameshagalave',
    badgeText: 'Repositories'
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    description: 'Connect with me for professional updates, internship opportunities, industry outreach, and tech discussions.',
    iconName: 'Linkedin',
    url: 'https://linkedin.com/in/prathameshagalave',
    badgeText: 'Professional'
  },
  {
    id: 'instagram',
    platform: 'Instagram',
    description: 'Get a behind-the-scenes look at my daily coding logs, desktop setups, learning updates, and minor dev projects.',
    iconName: 'Instagram',
    url: 'https://instagram.com/prathamesh_dev',
    badgeText: 'Dev Logs'
  },
  {
    id: 'twitter',
    platform: 'Twitter / X',
    description: 'Follow me for real-time thoughts on AI technologies, Python developments, frontend components, and startup cultures.',
    iconName: 'Twitter',
    url: 'https://twitter.com/prathamesh_dev',
    badgeText: 'Tech Thoughts'
  },
  {
    id: 'youtube',
    platform: 'YouTube',
    description: 'Video tutorials and walk-through guides covering Python, automation algorithms, FastAPI architectures, and React apps.',
    iconName: 'Youtube',
    url: 'https://youtube.com/c/prathamesh_dev_placeholder', // YouTube placeholder
    badgeText: 'Tutorials'
  },
  {
    id: 'portfolio',
    platform: 'Portfolio',
    description: 'View custom-designed project portfolios, automated telemetry trackers, dynamic blogs, and certified credentials.',
    iconName: 'Globe',
    url: '/',
    badgeText: 'Main Site'
  }
];

export const availabilityStatus = {
  currentStatus: 'Active Student & Aspiring Intern',
  preferredOpportunities: 'Full Stack, Backend (Python/FastAPI), or AI Integrations',
  workingHours: '9:00 AM - 6:00 PM (IST)',
  responseTime: 'Under 12 Hours',
  timeZone: 'Asia/Kolkata (GMT+5:30)'
};

export const locationDetails = {
  city: 'Nanded',
  state: 'Maharashtra',
  country: 'India',
  description: 'Currently based in Nanded, pursuing my Computer Engineering studies and building full-stack automated intelligence solutions. Open to hybrid or remote work environments globally.',
  coordinates: { lat: 19.1383, lng: 77.3210 }
};

export const contactFaqs = [
  {
    id: 'faq-1',
    question: 'Are you available for internships?',
    answer: 'Yes, absolutely! I am actively searching for computer science, software engineering, and full-stack/backend (Python/React) internship opportunities starting immediately or in subsequent terms.'
  },
  {
    id: 'faq-2',
    question: 'Do you accept freelance work?',
    answer: 'Yes! I take on selective freelance projects, specifically focusing on custom FastAPI server backends, database integrations, React visual layouts, and web scraping or task automation workflows.'
  },
  {
    id: 'faq-3',
    question: 'What technologies do you work with?',
    answer: 'My primary stack centers around Python (FastAPI, Flask, SQLAlchemy, Celery), JavaScript/TypeScript (React, Node.js, Express), databases (PostgreSQL, SQLite, Firestore), and DevOps tools (Docker, GitHub Actions).'
  },
  {
    id: 'faq-4',
    question: 'How quickly do you respond?',
    answer: 'I aim to respond to all professional emails and form queries within 12 hours. For instant discussions, you can reach out directly on LinkedIn.'
  },
  {
    id: 'faq-5',
    question: 'Can we collaborate on open-source projects?',
    answer: 'I would love to! If you have an exciting repository, open-source library, or startup prototype related to AI development or Python frameworks, feel free to pitch me!'
  }
];

export const contactCTA = {
  heading: "Let's Build Something Amazing Together",
  description: 'Whether you have a vacancy, a project idea, a collaboration proposal, or just want to exchange technical notes, do not hesitate to drop a line!',
  resumeUrl: '#', // Linked with existing resume action
  projectsUrl: '/projects'
};
