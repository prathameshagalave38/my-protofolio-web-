/**
 * Centralized Certifications Data
 * Equipped with overview stats, category filters, and detailed certificate items.
 */

export const certificatesData = {
  hasCertificates: true,
  stats: [
    { id: 'total', label: 'Total Certificates', value: 8, iconName: 'Award', color: 'text-sky-400' },
    { id: 'platforms', label: 'Learning Platforms', value: 4, iconName: 'Compass', color: 'text-indigo-400' },
    { id: 'completed', label: 'Completed Courses', value: 12, iconName: 'CheckCircle2', color: 'text-teal-400' },
    { id: 'active', label: 'Active Learning', value: 3, iconName: 'Sparkles', color: 'text-amber-400' }
  ],
  categories: [
    { id: 'all', label: 'All' },
    { id: 'Programming', label: 'Programming' },
    { id: 'Web Development', label: 'Web Development' },
    { id: 'Python', label: 'Python' },
    { id: 'Artificial Intelligence', label: 'Artificial Intelligence' },
    { id: 'Cloud', label: 'Cloud' },
    { id: 'Databases', label: 'Databases' },
    { id: 'Tools', label: 'Tools' },
    { id: 'Other', label: 'Other' }
  ],
  achievements: [
    {
      id: 1,
      title: 'Continuous Learner',
      description: 'Logged over 250+ hours of self-paced advanced system design, backend development, and AI logic structures.',
      iconName: 'Sparkles'
    },
    {
      id: 2,
      title: 'Web Development',
      description: 'Successfully deployed responsive, state-managed applications using React, Node.js, and lightweight state systems.',
      iconName: 'Layout'
    },
    {
      id: 3,
      title: 'Python Mastery',
      description: 'Created multiple data scraping pipelines, API validation layers, and automated batch files.',
      iconName: 'Terminal'
    },
    {
      id: 4,
      title: 'Artificial Intelligence',
      description: 'Configured prompt engineering pipelines, multi-turn conversational agents, and connected large language model endpoints.',
      iconName: 'BrainCircuit'
    }
  ],
  items: [
    {
      id: 1,
      title: 'Python for Data Science, AI & Development',
      issuer: 'IBM / Coursera',
      issueDate: 'October 2024',
      category: 'Python',
      credentialId: 'IBM-PYDS-AI-7781',
      status: 'Verified',
      skills: ['Python Programming', 'Data Structures', 'Data Manipulation', 'API Integration', 'Libraries (Pandas, Numpy)'],
      description: 'A comprehensive study of python variables, loops, object-oriented concepts, and utilizing REST APIs to manipulate structured data files.',
      verifyURL: 'https://coursera.org/verify/placeholder-ibm-python',
      downloadURL: '/resume/certificates/python-ai.pdf',
      thumbnailPlaceholder: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&auto=format&fit=crop&q=60'
    },
    {
      id: 2,
      title: 'Generative AI Foundation Course',
      issuer: 'Google Cloud / Coursera',
      issueDate: 'November 2024',
      category: 'Artificial Intelligence',
      credentialId: 'GCP-GENAI-FDN-9902',
      status: 'Verified',
      skills: ['Generative AI', 'Large Language Models (LLMs)', 'Prompt Design', 'Google Vertex AI', 'Responsible AI'],
      description: 'Covers the technical architectures of LLMs, attention mechanisms, decoder structures, prompt engineering rules, and ethical design principles.',
      verifyURL: 'https://coursera.org/verify/placeholder-gcp-genai',
      downloadURL: '/resume/certificates/gcp-genai.pdf',
      thumbnailPlaceholder: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800&auto=format&fit=crop&q=60'
    },
    {
      id: 3,
      title: 'Full Stack Web Development with React',
      issuer: 'Meta / Coursera',
      issueDate: 'August 2024',
      category: 'Web Development',
      credentialId: 'META-REACT-FS-1039',
      status: 'Verified',
      skills: ['React.js', 'State Management (Context, Redux)', 'Tailwind CSS', 'Vite', 'RESTful API Integration'],
      description: 'Advanced course on React hooks, fiber algorithms, single page navigation flows, modular system files, and production optimization steps.',
      verifyURL: 'https://coursera.org/verify/placeholder-meta-react',
      downloadURL: '/resume/certificates/meta-react.pdf',
      thumbnailPlaceholder: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=60'
    },
    {
      id: 4,
      title: 'Database Management & SQL Systems',
      issuer: 'Coursera Academic',
      issueDate: 'June 2024',
      category: 'Databases',
      credentialId: 'DB-SQL-MNGT-5541',
      status: 'Verified',
      skills: ['MySQL', 'Relational Databases', 'Table Schema Design', 'Entity Relational Models', 'Indexing & Speed Optimization'],
      description: 'Structured database training covering primary & foreign keys, normalization (1NF, 2NF, 3NF), subqueries, and table join query design.',
      verifyURL: 'https://coursera.org/verify/placeholder-db-sql',
      downloadURL: '/resume/certificates/db-sql.pdf',
      thumbnailPlaceholder: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&auto=format&fit=crop&q=60'
    },
    {
      id: 5,
      title: 'Advanced Python OOP and Automation',
      issuer: 'FreeCodeCamp',
      issueDate: 'December 2024',
      category: 'Programming',
      credentialId: 'FCC-ADV-OOP-9921',
      status: 'Verified',
      skills: ['Python OOP', 'FastAPI Web Servers', 'Decorators & Generators', 'Automated Scripting', 'Multi-threading Scraping'],
      description: 'Detailed deep dive into standard class methods, multiple inheritance, background worker loops, exception handlers, and task logging.',
      verifyURL: 'https://freecodecamp.org/verify/placeholder-fcc-python',
      downloadURL: '/resume/certificates/fcc-python.pdf',
      thumbnailPlaceholder: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=60'
    },
    {
      id: 6,
      title: 'Cloud Foundations & Container Scaling',
      issuer: 'AWS Academy',
      issueDate: 'September 2024',
      category: 'Cloud',
      credentialId: 'AWS-CLD-FDN-3829',
      status: 'Verified',
      skills: ['AWS Services (EC2, S3)', 'Docker Containers', 'Microservice Deployment', 'Serverless Computes'],
      description: 'Core cloud training exploring cloud migration patterns, load balancer configurations, docker container packaging, and serverless APIs.',
      verifyURL: 'https://aws.org/verify/placeholder-aws-cloud',
      downloadURL: '/resume/certificates/aws-cloud.pdf',
      thumbnailPlaceholder: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=60'
    },
    {
      id: 7,
      title: 'Git Version Control & Agile Collaboration',
      issuer: 'GitHub Certifications',
      issueDate: 'July 2024',
      category: 'Tools',
      credentialId: 'GH-GIT-AGL-8821',
      status: 'Verified',
      skills: ['Git Versioning', 'GitHub Sprints', 'Pull Request Reviewing', 'Merge Conflict Resolutions'],
      description: 'Covers atomic commit rules, branch management schemes, interactive rebases, git hooks, and managing agile developer reviews.',
      verifyURL: 'https://github.com/verify/placeholder-git',
      downloadURL: '/resume/certificates/git-cert.pdf',
      thumbnailPlaceholder: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=60'
    },
    {
      id: 8,
      title: 'Professional Software Testing & QA Standards',
      issuer: 'Technical Board',
      issueDate: 'November 2024',
      category: 'Other',
      credentialId: 'QA-SOFT-TEST-3311',
      status: 'Verified',
      skills: ['Unit Testing', 'Integration Testing', 'Pytest Framework', 'Test-Driven Development (TDD)'],
      description: 'Practical training focusing on designing comprehensive assertions, modular test suites, continuous regression steps, and integration builds.',
      verifyURL: 'https://board.org/verify/placeholder-testing',
      downloadURL: '/resume/certificates/testing-cert.pdf',
      thumbnailPlaceholder: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=60'
    }
  ]
};
