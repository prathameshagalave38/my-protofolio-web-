/**
 * Centralized Resume Data
 * Drives the Resume viewer, Quick Information section, and FAQs.
 */

export const resumeData = {
  overview: [
    {
      id: 'status',
      title: 'Current Status',
      value: 'Available for Opportunities',
      description: 'Open to Internship and Junior Developer roles',
      iconName: 'UserCheck',
      color: 'text-emerald-400'
    },
    {
      id: 'focus',
      title: 'Primary Focus',
      value: 'Full Stack & AI Dev',
      description: 'FastAPI, Python automation, React screens',
      iconName: 'Cpu',
      color: 'text-sky-400'
    },
    {
      id: 'education',
      title: 'Education',
      value: 'Computer Eng. Diploma',
      description: 'Final Year Student (Pursuing)',
      iconName: 'GraduationCap',
      color: 'text-indigo-400'
    }
  ],
  downloadDetails: {
    filePath: '/resume/resume-placeholder.pdf',
    fileName: 'Prathamesh_Agalave_Resume.pdf',
    fileSize: '240 KB',
    lastUpdated: 'July 2026',
    version: 'v2.1.4'
  },
  quickInfo: {
    education: {
      title: 'Education',
      items: [
        {
          degree: 'Diploma in Computer Engineering',
          institution: 'Gramin Technical and Management Campus / Government Polytechnic',
          location: 'Maharashtra, India',
          duration: 'Ongoing (Final Year)'
        }
      ]
    },
    experience: {
      title: 'Professional Experience',
      items: [
        {
          role: 'Python AI/ML Intern',
          company: 'Dream Webies Private Limited',
          duration: '3 Months (Recent)'
        }
      ]
    },
    skills: {
      title: 'Core Technologies',
      list: ['Python', 'FastAPI', 'React.js', 'Node.js', 'Express', 'MongoDB', 'MySQL', 'Git & GitHub', 'REST APIs', 'Generative AI API']
    },
    languages: {
      title: 'Languages',
      list: ['English (Professional)', 'Marathi (Native)', 'Hindi (Fluent)']
    },
    availability: {
      title: 'Availability',
      status: 'Immediate (Remote & Hybrid options)'
    }
  },
  faqs: [
    {
      id: 1,
      question: 'Are you available for internships?',
      answer: 'Yes! I am actively looking for Python backend, React frontend, or AI/ML-focused internships. I am available to start immediately on remote or hybrid structures.'
    },
    {
      id: 2,
      question: 'Can I contact you for freelance work?',
      answer: 'Absolutely. I enjoy helping startups and individuals build robust automation scripts, responsive portfolios, database adapters, or custom API endpoints.'
    },
    {
      id: 3,
      question: 'Which technologies do you specialize in?',
      answer: 'My specialized tech stack revolves around Python (FastAPI, scripting), Javascript (React, Node, Express), databases (MongoDB, MySQL), and LLM API integrations (Google Gemini prompt configurations).'
    },
    {
      id: 4,
      question: 'How often is this resume updated?',
      answer: 'I update my professional profile and resume at the end of every active sprint, major certification course, or key project deployment (typically monthly).'
    }
  ]
};
