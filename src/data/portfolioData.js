export const personalInfo = {
  brandLogo: 'DP.',
  name: 'Dhanush Pandi R',
  role: 'Python Full Stack Developer',
  availabilityBadge: 'Available for Opportunities',
  animatedRoles: [
    'Python Developer',
    'Full Stack Developer',
    'React.js Developer',
    'Backend Developer',
  ],
  heroDescription:
    'Enthusiastic Python Full Stack Developer passionate about building scalable web applications, developing REST APIs, managing databases, and creating efficient software solutions.',
  phone: '+91 9344899383',
  phoneHref: 'tel:+919344899383',
  email: 'dhanushpandirajappan@gmail.com',
  emailHref: 'mailto:dhanushpandirajappan@gmail.com',
  location: 'Dindigul, Tamil Nadu, India',
  // Resume file located in /public
  resumeUrl: '/Dhanush Pandi CV.pdf',
  resumeDownloadName: 'Dhanush_Pandi_R_Resume.pdf',
  // Replace with your profile photo path (e.g. '/images/profile.jpg') when ready
  profileImageUrl: '',
  // Configure social URLs via environment variables or update directly below
  socialLinks: {
    github: import.meta.env.VITE_GITHUB_URL || '',
    linkedin: import.meta.env.VITE_LINKEDIN_URL || '',
    email: 'mailto:dhanushpandirajappan@gmail.com',
  },
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const heroFloatingBadges = [
  { name: 'Python', iconKey: 'python', position: 'top-4 -left-4 sm:-left-6' },
  { name: 'React', iconKey: 'react', position: 'top-10 -right-4 sm:-right-6' },
  { name: 'JavaScript', iconKey: 'javascript', position: 'bottom-14 -left-4 sm:-left-8' },
  { name: 'MySQL', iconKey: 'mysql', position: 'bottom-4 -right-3 sm:-right-6' },
];

export const aboutData = {
  heading: 'About Me',
  subtitle: 'Building clean, maintainable, and scalable full stack applications.',
  paragraphs: [
    "I'm an enthusiastic and detail-oriented Python Full Stack Developer with a strong foundation in Python, Data Structures and Algorithms, Object-Oriented Programming, and problem-solving.",
    'I have knowledge of developing scalable applications, REST API integration, database management, automation, debugging, and backend development using Flask and Django.',
    'I also have hands-on experience developing modules for insurance web applications using Node.js, Express.js, React.js, MySQL, and GitHub.',
    "I'm passionate about writing clean, efficient, and maintainable code and applying my technical knowledge to real-world projects.",
  ],
  highlights: [
    {
      title: 'Python Development',
      description:
        'Strong foundation in Python, OOP, Data Structures & Algorithms, scripting, automation, and debugging.',
      iconKey: 'python',
    },
    {
      title: 'Full Stack Development',
      description:
        'Building responsive interfaces in React.js paired with Flask, Django, Node.js, and Express.js APIs.',
      iconKey: 'layers',
    },
    {
      title: 'Database Management',
      description:
        'Designing relational schemas, writing SQL queries, and managing application data with MySQL.',
      iconKey: 'database',
    },
    {
      title: 'Insurance Domain Knowledge',
      description:
        'Understanding of General & Life Insurance workflows, policy lifecycles, endorsements, and claims.',
      iconKey: 'shield',
    },
  ],
};

export const skillCategories = [
  {
    id: 'programming',
    category: 'Programming',
    description: 'Core languages and query foundations',
    accent: 'from-[#2563EB] to-[#22D3EE]',
    skills: [
      { name: 'Python', iconKey: 'python' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'SQL', iconKey: 'sql' },
    ],
  },
  {
    id: 'frontend',
    category: 'Frontend',
    description: 'Modern, responsive user interfaces',
    accent: 'from-[#22D3EE] to-[#8B5CF6]',
    skills: [
      { name: 'HTML', iconKey: 'html' },
      { name: 'CSS', iconKey: 'css' },
      { name: 'React.js', iconKey: 'react' },
    ],
  },
  {
    id: 'backend',
    category: 'Backend',
    description: 'Server-side frameworks & API design',
    accent: 'from-[#8B5CF6] to-[#2563EB]',
    skills: [
      { name: 'Flask', iconKey: 'flask' },
      { name: 'Django', iconKey: 'django' },
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Express.js', iconKey: 'express' },
      { name: 'REST APIs', iconKey: 'api' },
    ],
  },
  {
    id: 'database',
    category: 'Database',
    description: 'Relational data modeling & persistence',
    accent: 'from-[#2563EB] to-[#8B5CF6]',
    skills: [{ name: 'MySQL', iconKey: 'mysql' }],
  },
  {
    id: 'aiml',
    category: 'AI / ML',
    description: 'Data analysis & agentic AI workflows',
    accent: 'from-[#22D3EE] to-[#2563EB]',
    skills: [
      { name: 'NumPy', iconKey: 'numpy' },
      { name: 'Pandas', iconKey: 'pandas' },
      { name: 'Agentic AI', iconKey: 'ai' },
    ],
  },
  {
    id: 'tools',
    category: 'Tools',
    description: 'Development, testing & collaboration suite',
    accent: 'from-[#8B5CF6] to-[#22D3EE]',
    skills: [
      { name: 'VS Code', iconKey: 'vscode' },
      { name: 'Antigravity', iconKey: 'antigravity' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'MySQL Workbench', iconKey: 'workbench' },
      { name: 'Jupyter Notebook', iconKey: 'jupyter' },
      { name: 'Google Colab', iconKey: 'colab' },
      { name: 'Postman', iconKey: 'postman' },
    ],
  },
];

export const experienceData = [
  {
    id: 'tamil-info-tech',
    organization: 'Tamil Info Tech, Dindigul',
    position: 'Python Full Stack Development Intern',
    duration: 'September 2024 – March 2025',
    type: 'Internship',
    points: [
      'Gained practical knowledge of Python Full Stack Development.',
      'Worked with frontend and backend development technologies.',
      'Learned database integration and application development.',
    ],
    technologies: ['Python', 'HTML', 'CSS', 'JavaScript', 'React.js', 'MySQL'],
  },
];

export const projectsData = [
  {
    id: 'e-cheque-split-key',
    title: 'Split-Key Authentication for E-Cheque Transaction',
    badge: 'Academic / Full Stack Project',
    description:
      'Developed a web-based E-Cheque system for secure online money transfers between users and banks.',
    techStack: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'XAMPP/WAMP', 'SSL/HTTPS'],
    features: [
      'Implemented Split-Key Authentication to securely verify payment transactions.',
      'Developed User and E-Banker modules.',
      'Implemented registration and login functionality.',
      'Developed cheque transactions and transaction history.',
      'Managed MySQL databases for user and transaction details.',
      'Performed system testing.',
    ],
    imageUrl: '', // Add '/images/e-cheque.png' when available
    githubUrl: '', // Add repository URL when ready
    liveDemoUrl: '', // Add live demo URL when ready
    theme: 'blue',
  },
  {
    id: 'insurance-web-app',
    title: 'Insurance Web Application',
    badge: 'Practical Development Experience',
    description:
      'Hands-on experience developing modules for an Insurance Web Application.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'GitHub'],
    features: [
      'Frontend module development.',
      'Backend API integration.',
      'Database connectivity.',
      'Insurance workflow understanding.',
    ],
    note: 'Hands-on module development experience rather than an independently owned product.',
    imageUrl: '', // Add '/images/insurance-app.png' when available
    githubUrl: '', // Add repository URL if public
    liveDemoUrl: '', // Add demo URL if available
    theme: 'purple',
  },
];

export const insuranceDomainData = {
  heading: 'Insurance Domain Knowledge',
  subtitle:
    'Functional understanding of General and Life Insurance operations, policy lifecycles, and claims processing workflows.',
  generalInsuranceLOBs: [
    'Motor Insurance',
    'Health Insurance',
    'Travel Insurance',
    'Home/Property Insurance',
    'Other Lines of Business (LOBs)',
  ],
  generalLifecycle: [
    { step: '01', title: 'Quote Creation' },
    { step: '02', title: 'Policy Creation' },
    { step: '03', title: 'Endorsement' },
    { step: '04', title: 'Claims' },
    { step: '05', title: 'Renewal' },
  ],
  lifeProcesses: [
    { step: '01', title: 'Proposal' },
    { step: '02', title: 'Underwriting' },
    { step: '03', title: 'Premium Payment' },
    { step: '04', title: 'Policy Issuance' },
    { step: '05', title: 'Servicing' },
    { step: '06', title: 'Maturity' },
    { step: '07', title: 'Claims' },
  ],
  claimsKnowledge: [
    'FNOL / Claim Reporting',
    'Claim Assessment',
    'Claim Settlement',
    'Policy Changes',
    'Renewal Processes',
  ],
};

export const educationData = [
  {
    id: 'bsc-cs',
    degree: 'B.Sc. Computer Science',
    institution: 'G.T.N Arts College, Dindigul',
    duration: '2021 – 2024',
    score: 'Percentage: 72%',
  },
  {
    id: 'hsc',
    degree: 'HSC – Computer Science',
    institution: 'MSP Solai Nadar Memorial Higher Secondary School, Dindigul',
    duration: '2021',
    score: 'Percentage: 82%',
  },
  {
    id: 'sslc',
    degree: 'SSLC',
    institution: "St. Anne's Academy Higher Secondary School, Dindigul",
    duration: '2019',
    score: 'Percentage: 75%',
  },
];

export const certificationsData = [
  {
    id: 'python-full-stack-cert',
    title: 'Python Full Stack Development',
    institution: 'Tamil Info Tech, Dindigul',
    duration: 'September 2024 – March 2025',
    credentialNote: 'Completed hands-on full stack training covering Python, web frontend, backend, and database integration.',
  },
];

export const contactData = {
  heading: "Let's Work Together",
  description:
    "I'm interested in Python Developer, Full Stack Developer, and Software Development opportunities. Feel free to contact me for professional opportunities and collaborations.",
};
