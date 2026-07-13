/**
 * Centralized Academic Education & Roadmap Data
 */

export const educationData = [
  {
    id: 1,
    degree: 'Diploma in Computer Engineering',
    institution: 'Gramin Technical and Management Campus',
    location: 'Nanded, Maharashtra, India',
    duration: 'Ongoing (Final Year)',
    currentSemester: 'Semester 5/6',
    semester: '5th Semester',
    achievements: [
      'Maintained consistent high academic standing with strong performance across practical labs.',
      'Represented the department in national-level technical competitions and programming hackathons.'
    ],
    projects: [
      {
        name: 'Automated Student Portal API',
        description: 'A modular FastAPI database wrapper handling dynamic timetable distributions and test grades.'
      },
      {
        name: 'Responsive Portfolio Platform',
        description: 'A modern, accessible personal catalog highlighting projects with customized localization hooks.'
      }
    ],
    technicalActivities: [
      'Active participant in coding bootcamps and algorithmic puzzle challenges.',
      'Organized department workshops introducing peer students to the Git version control system.'
    ],
    skillsLearned: ['Data Structures', 'Operating Systems', 'Software Engineering', 'Database Management', 'Object-Oriented Programming'],
    relevantSubjects: [
      'Java Programming',
      'Advanced Database Systems',
      'Client Side Scripting',
      'Computer Networks',
      'Mobile Application Development'
    ],
    gpa: 'Awaiting Final Aggregate',
    icon: 'GraduationCap'
  },
  {
    id: 2,
    degree: 'Higher Secondary Certificate (12th Standard)',
    institution: 'Junior College of Science & Commerce',
    location: 'Nanded, Maharashtra, India',
    duration: 'Completed',
    skillsLearned: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science Foundations'],
    relevantSubjects: ['Advanced Mathematics', 'Basic Logic Circuits', 'Introductory C Programming'],
    gpa: 'First Class with Distinction',
    icon: 'School'
  }
];

export const academicTimeline = [
  {
    id: 1,
    title: '12th Completed',
    institution: 'Junior College of Science & Commerce',
    duration: 'Completed',
    description: 'Secured deep foundational understanding in physics, chemistry, and higher algebra.'
  },
  {
    id: 2,
    title: 'Started Diploma in Computer Engineering',
    institution: 'Gramin Technical and Management Campus',
    duration: 'Year 1',
    description: 'Transitioned to specialized computer architectural learning and digital systems.'
  },
  {
    id: 3,
    title: 'Programming Fundamentals',
    institution: 'Academic Curriculum',
    duration: 'Year 1 - 2',
    description: 'Mastered standard software principles including arrays, procedural loops, and recursive functions.'
  },
  {
    id: 4,
    title: 'Web Development',
    institution: 'Self-Learning & Academy',
    duration: 'Year 2',
    description: 'Began building interactive layouts using Tailwind CSS utility frameworks and modern state hubs.'
  },
  {
    id: 5,
    title: 'Python Development',
    institution: 'Technical Laboratories',
    duration: 'Year 2 - 3',
    description: 'Explored core Python logic, scripting libraries, automated scrapers, and local server setups.'
  },
  {
    id: 6,
    title: 'Artificial Intelligence Learning',
    institution: 'Personal Deep Dive',
    duration: 'Active',
    description: 'Studied fundamental ML pipelines, prompt parameters, and multimodal API connectors.'
  },
  {
    id: 7,
    title: 'Graduation Goal',
    institution: 'Future Milestone',
    duration: 'Upcoming Year',
    description: 'Concluding the academic program with high honors and transition to enterprise product delivery.'
  }
];

export const academicSubjects = [
  { name: 'Programming', description: 'Advanced object-oriented abstractions, recursion, and compiler steps.' },
  { name: 'Data Structures', description: 'Linked lists, queues, stack structures, sorting matrices, and trees.' },
  { name: 'Database Management', description: 'Entity relational models, query designs, table configurations, and indexing.' },
  { name: 'Web Development', description: 'Crafting responsive user interfaces, modular components, and REST clients.' },
  { name: 'Computer Networks', description: 'IP addressing, layer protocols, socket connections, and network firewalls.' },
  { name: 'Artificial Intelligence', description: 'Analyzing dataset models, semantic token parsing, and generative API hubs.' },
  { name: 'Software Engineering', description: 'Agile sprints, documentation schemes, SDLC life phases, and design protocols.' },
  { name: 'Cloud Computing (Learning)', description: 'Studying virtual container structures and scalable remote data caches.' }
];

export const academicGoalsRoadmap = [
  { id: 1, step: 'Complete Diploma', target: 'Excellent aggregate GPA and comprehensive hardware understanding.' },
  { id: 2, step: 'Build Real Projects', target: 'Crafting production-ready client systems featuring real databases.' },
  { id: 3, step: 'Master Full Stack', target: 'Unifying client layout animations with heavy, secure database routers.' },
  { id: 4, step: 'Learn Cloud', target: 'Deploying networks across virtual clouds, balancing workloads, and logging errors.' },
  { id: 5, step: 'Master AI', target: 'Fine-tuning open models on local servers and building complex cognitive pipelines.' },
  { id: 6, step: 'Become Full Stack AI Engineer', target: 'Operating at the cutting edge, leading development teams to build intelligent systems.' }
];
