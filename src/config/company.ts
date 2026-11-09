export const company = {
  name: 'QUINTECH TECHNOLOGIES',
  shortName: 'QUINTECH',
  tagline: 'Engineering the Future. Intelligence that Inspires.',
  description:
    'QUINTECH TECHNOLOGIES is an innovation-driven technology company focused on developing intelligent digital solutions, advanced software applications, AI-powered platforms, and scalable technology products.',
  vision:
    'To become a globally recognized technology company delivering intelligent, innovative, and impactful digital solutions that transform businesses and improve everyday lives.',
  mission: [
    'Build intelligent and scalable technology solutions.',
    'Solve real-world problems through innovation.',
    'Develop AI-powered digital products.',
    'Deliver reliable software engineering services.',
    'Encourage research and technological advancement.',
    'Create opportunities for passionate technology professionals.',
    'Establish meaningful business and technology partnerships.',
  ],
  coreValues: [
    {
      title: 'Innovation',
      description: 'Pushing boundaries with creative technological solutions that shape the future.',
      icon: 'Lightbulb',
    },
    {
      title: 'Integrity',
      description: 'Building trust through transparent, honest, and ethical business practices.',
      icon: 'Shield',
    },
    {
      title: 'Excellence',
      description: 'Delivering outstanding quality in every project, product, and partnership.',
      icon: 'Award',
    },
    {
      title: 'Collaboration',
      description: 'Working together across teams and with partners to achieve shared success.',
      icon: 'Users',
    },
    {
      title: 'Accountability',
      description: 'Taking ownership of our commitments and delivering on our promises.',
      icon: 'Target',
    },
    {
      title: 'Creativity',
      description: 'Encouraging bold thinking and unconventional approaches to problem-solving.',
      icon: 'Palette',
    },
    {
      title: 'Continuous Learning',
      description: 'Embracing growth, adapting to change, and mastering emerging technologies.',
      icon: 'BookOpen',
    },
  ],
  contact: {
    email: 'quintech.info@gmail.com',
    phone: '+91 90006 31550',
    address: 'Hyderabad, Telangana, India',
  },
  social: {
    linkedin: '',
    instagram: '',
    github: '',
    twitter: '',
  },
};

export const leadership = [
  {
    name: 'Aditya Achanta',
    designation: 'Founder & Chairman',
    bio: "Aditya Achanta is the Founder & Chairman of QUINTECH TECHNOLOGIES. He established the company with a vision to build intelligent digital solutions, lead technological innovation, and shape the company's long-term future roadmap.",
    responsibilities: [
      'Company vision and strategic direction',
      'Long-term business planning',
      'Technology innovation and organizational development',
      'Strategic partnerships and business expansion',
      "Building the company's culture and future roadmap",
    ],
    skills: [
      'Strategic Leadership',
      'Technology Innovation',
      'Business Development',
      'AI & Machine Learning',
      'Software Architecture',
      'Product Strategy',
    ],
    linkedin: '',
    photo: '/images/leadership/aditya-achanta-founder.png',
  },
  {
    name: 'Satish Sirigirisetti',
    designation: 'Co-Founder & Chief Executive Officer (CEO)',
    bio: 'Satish Sirigirisetti is the Co-Founder & CEO of QUINTECH TECHNOLOGIES. He leads overall business operations and execution, translating strategy into actionable plans and managing performance across all company initiatives.',
    responsibilities: [
      'Overall business operations and execution',
      'Translating company strategy into actionable plans',
      'Team coordination and operational performance',
      'Client relationships and business development',
      'Managing execution across company initiatives',
    ],
    skills: [
      'Operations Management',
      'Business Strategy',
      'Team Leadership',
      'Client Relations',
      'Project Management',
      'Business Development',
    ],
    linkedin: '',
    photo: '/images/leadership/satish-sirigirisetti-ceo.png',
  },
  {
    name: 'Bandi Damini',
    designation: 'Chief Strategy & Growth Officer (CSGO)',
    bio: 'Bandi Damini is the Chief Strategy & Growth Officer of QUINTECH TECHNOLOGIES. She drives business growth and market research, builds strategic partnerships, and guides market expansion and brand positioning.',
    responsibilities: [
      'Business growth and market research',
      'Strategic partnerships and opportunities',
      'Market expansion and brand positioning',
      'Growth planning and business development',
    ],
    skills: [
      'Strategic Planning',
      'Market Research',
      'Business Growth',
      'Partnership Development',
      'Brand Strategy',
      'Competitive Analysis',
    ],
    linkedin: '',
    photo: null,
  },
];

export interface TeamMemberProfile {
  name: string;
  designation: string;
  department: string;
  academicBackground?: string;
  bio: string;
  responsibilities: string[];
  skills: string[];
  linkedin?: string;
  photo: string | null;
}

export const teamMembers: TeamMemberProfile[] = [
  {
    name: 'Gundlapalli Meghana',
    designation: 'Full Stack Developer Associate',
    department: 'Technology & Product Development',
    bio: 'Gundlapalli Meghana is a Full Stack Developer Associate at QUINTECH Technologies. She contributes to designing, developing, and maintaining modern web applications by working across frontend and backend technologies. She is part of the technology team, collaborating with developers to build scalable, efficient, and user-friendly digital solutions. She is passionate about software development, continuous learning, and transforming innovative ideas into practical technology solutions.',
    responsibilities: [
      'Frontend Development: Develop responsive, modern, and user-friendly web interfaces.',
      'Backend Development: Assist in building server-side applications, APIs, and business logic.',
      'Database Management: Work with databases, data integration, and backend connectivity.',
      'API Integration: Integrate REST APIs and connect frontend applications with backend services.',
      'Application Development: Contribute to building, testing, and maintaining company products and projects.',
      'Debugging & Optimization: Identify bugs, troubleshoot issues, and improve application performance.',
      'Team Collaboration: Collaborate with developers, UI/UX designers, and project leads.',
      'Continuous Learning: Explore modern frameworks, tools, and emerging technologies.',
    ],
    skills: [
      'Frontend Development',
      'Backend Development',
      'React & Next.js',
      'TypeScript',
      'Node.js & REST APIs',
      'Database Management',
      'Supabase & PostgreSQL',
      'Responsive UI/UX Design',
      'Git & GitHub',
      'Debugging & Performance Optimization',
      'Continuous Learning',
    ],
    linkedin: '',
    photo: '/images/team/gundlapalli-meghana.jpg',
  },
  {
    name: 'APPANA PHANI VENKAT',
    designation: 'Data Science Associate',
    department: 'Data Science & Artificial Intelligence',
    academicBackground: 'Data Science Student',
    bio: 'APPANA PHANI VENKAT is a Data Science enthusiast interested in Data Analytics, Machine Learning, and emerging Artificial Intelligence technologies. As a Data Science Associate at Quintech Technologies, he contributes to data-driven research, analytical solutions, machine learning initiatives, and exploring innovative AI applications.',
    responsibilities: [
      'Data-Driven Research: Contribute to data-driven research, analytical explorations, and experimental machine learning pipelines.',
      'Analytical Solutions: Assist in structuring analytical solutions, data cleaning, and statistical modeling workflows.',
      'Machine Learning Initiatives: Develop, evaluate, and fine-tune predictive models and ML algorithms using Python.',
      'AI & Emerging Tech: Research and explore innovative applications in Generative AI, Large Language Models (LLMs), and neural systems.',
      'Statistical Analysis: Perform statistical evaluations, quantitative hypothesis testing, and exploratory data analysis (EDA).',
      'Data Visualization: Create clear, intuitive data visualizations and insight charts to communicate findings effectively.',
      'Python Programming: Implement clean, modular, and optimized Python scripts for data science and analysis tasks.',
      'Continuous Learning: Continuously master emerging data science frameworks, modern AI tools, and cutting-edge methodologies.',
    ],
    skills: [
      'Python Programming',
      'Data Science',
      'Data Analytics',
      'Machine Learning',
      'Statistical Analysis',
      'Data Visualization',
      'Generative AI',
      'Large Language Models (LLMs)',
    ],
    linkedin: '',
    photo: '/images/team/appana-phani-venkat.jpg',
  },
];

export const departments = [
  'Executive Leadership',
  'Artificial Intelligence & Machine Learning',
  'Software Engineering',
  'Product Development',
  'Research & Innovation',
  'Business Development',
  'Marketing & Communications',
  'Human Resources',
];

export const expertise = [
  {
    title: 'Artificial Intelligence & Machine Learning',
    description: 'Building intelligent systems that learn, adapt, and transform industries.',
    icon: 'Brain',
  },
  {
    title: 'Full-Stack Development',
    description: 'End-to-end software engineering from frontend to backend and beyond.',
    icon: 'Code',
  },
  {
    title: 'Web Application Development',
    description: 'Modern, scalable web applications built with cutting-edge technologies.',
    icon: 'Globe',
  },
  {
    title: 'Mobile Application Development',
    description: 'Native and cross-platform mobile experiences for Android and beyond.',
    icon: 'Smartphone',
  },
  {
    title: 'Computer Vision',
    description: 'Intelligent visual systems for detection, classification, and analysis.',
    icon: 'Eye',
  },
  {
    title: 'Generative AI',
    description: 'Harnessing the power of generative models for creative solutions.',
    icon: 'Sparkles',
  },
  {
    title: 'Cloud Computing',
    description: 'Scalable cloud infrastructure and architecture for modern applications.',
    icon: 'Cloud',
  },
  {
    title: 'Intelligent Automation',
    description: 'Automating processes with AI to drive efficiency and productivity.',
    icon: 'Zap',
  },
];
