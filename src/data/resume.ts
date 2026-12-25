export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  summary: string;
  highlights: string[];
  stack: string[];
  /** Add the deployed URL when ready (e.g. "https://mehsang.vercel.app") */
  liveUrl?: string;
  /** Add the repository URL when ready (e.g. "https://github.com/murarimishra45/mehsang") */
  repoUrl?: string;
  metrics: { label: string; value: string }[];
  visualType: 'mehsang' | 'interview';
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type: string;
  bullets: string[];
  tags: string[];
}

export interface EducationItem {
  institution: string;
  shortName: string;
  affiliation: string;
  degree: string;
  period: string;
  score: string;
  location: string;
}

export interface SkillGroup {
  category: 'Languages' | 'Frontend' | 'Backend' | 'Database' | 'Tools';
  items: string[];
}

export interface AchievementItem {
  title: string;
  detail: string;
  badge: string;
}

export const RESUME_DATA = {
  name: 'Krishna Murari Mishra',
  initials: 'KM',
  role: 'Co-Founder @ MehSang · Full-Stack Developer',
  headline: 'Building full-stack web apps & AI-powered tools.',
  location: 'Greater Delhi Area · Ghaziabad, UP',
  openToLocations: 'Greater Delhi Area · Gurugram',
  linkedinConnections: '500+',
  phone: '+91-7004600583',
  phoneHref: 'tel:+917004600583',
  email: 'murarimishra700@gmail.com',
  emailHref: 'mailto:murarimishra700@gmail.com',
  linkedin: 'https://www.linkedin.com/in/krishna-murari-mishra-159949332',
  linkedinLabel: 'linkedin.com/in/krishna-murari-mishra-159949332',
  github: 'https://github.com/murarimishra45',
  githubLabel: 'github.com/murarimishra45',
  leetcode: 'https://leetcode.com/u/7004600583/',
  leetcodeLabel: 'leetcode.com/u/7004600583',
  availability: 'Open to Software Engineer roles',
  graduationYear: '2027',
  summary:
    'Final-year B.Tech IT student (2023–2027) skilled in MERN Stack and DSA, with 200+ problems solved. Built full-stack apps using React, Next.js, Node.js, MongoDB; seeking Software Engineer roles.',

  quickStats: [
    { value: '200+', label: 'DSA Problems Solved', sub: 'LeetCode & GeeksforGeeks' },
    { value: '8.0', label: 'B.Tech IT CGPA', sub: 'RKGIT · 2023–2027' },
    { value: '1st', label: 'Tech Trivia 3.0', sub: 'Problem-solving & quiz prize' },
    { value: 'Finalist', label: 'Binary Hackathon 3.0', sub: 'Bi-Blitz team build' },
  ],

  education: [
    {
      institution: 'Raj Kumar Goel Institute of Technology',
      shortName: 'RKGIT',
      affiliation: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow',
      degree: 'B.Tech in Information Technology',
      period: '2023 – 2027',
      score: 'CGPA: 8.0',
      location: 'Ghaziabad, Uttar Pradesh',
    },
  ] satisfies EducationItem[],

  experience: [
    {
      role: 'Co-Founder',
      company: 'MehSang',
      period: 'Present',
      type: 'Startup / Product',
      bullets: [
        'Co-founded MehSang, a full-stack mehndi service booking platform for weddings, festivals, and special occasions built with MERN, Next.js, JWT auth, and Cloudinary.',
      ],
      tags: ['Co-Founder', 'Full-Stack', 'MERN', 'Next.js'],
    },
    {
      role: 'LLM Post Training Intern',
      company: 'Ethara AI',
      period: 'Apr 2026 – May 2026',
      type: 'Internship',
      bullets: [
        'Contributed to data preparation and evaluation tasks across AI and data projects supporting Large Language Model (LLM) post-training workflows.',
      ],
      tags: ['LLM Post-Training', 'Data Preparation', 'Model Evaluation', 'AI Workflows'],
    },
  ] satisfies ExperienceItem[],

  projects: [
    {
      id: 'mehsang',
      title: 'Mehsang',
      subtitle: 'Mehndi Service Booking Platform',
      category: 'Full-Stack Web Platform',
      summary:
        'A full-stack mehndi service booking platform for weddings, festivals, and special occasions — with role-based dashboards, service listings, and real-time scheduling.',
      highlights: [
        'Built a full-stack mehndi service booking platform for weddings, festivals, and special occasions.',
        'Implemented secure JWT authentication with separate customer and admin dashboards.',
        'Developed service profiles, booking management, availability scheduling, and real-time service listings.',
        'Integrated Cloudinary for optimized image storage; designed a responsive UI using React, Next.js, and Tailwind CSS.',
      ],
      stack: ['MERN', 'Next.js', 'Tailwind CSS', 'REST APIs', 'JWT', 'Cloudinary'],
      liveUrl: 'https://mehsang.com',
      repoUrl: 'https://github.com/murarimishra45',
      metrics: [
        { label: 'Auth', value: 'JWT + RBAC' },
        { label: 'Media', value: 'Cloudinary CDN' },
        { label: 'Dashboards', value: 'Customer & Admin' },
      ],
      visualType: 'mehsang',
    },
    {
      id: 'ai-interview-assistant',
      title: 'AI Interview Assistant',
      subtitle: 'Generative AI Practice Platform',
      category: 'AI-Powered Full-Stack App',
      summary:
        'An intelligent interview preparation workspace combining dynamic question generation, tailored feedback, and a visual dashboard to track readiness and progress over time.',
      highlights: [
        'Developed an AI-powered interview practice platform with intelligent question generation and personalized feedback.',
        'Created an interactive dashboard to track interview performance, response history, and overall progress.',
      ],
      stack: ['React', 'Node.js', 'Generative AI APIs'],
      liveUrl: '',
      repoUrl: '',
      metrics: [
        { label: 'Engine', value: 'GenAI APIs' },
        { label: 'Feedback', value: 'Personalized' },
        { label: 'Tracking', value: 'History Dashboard' },
      ],
      visualType: 'interview',
    },
  ] satisfies ProjectItem[],

  skillGroups: [
    {
      category: 'Languages',
      items: ['C++', 'JavaScript', 'SQL'],
    },
    {
      category: 'Frontend',
      items: ['React.js', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS'],
    },
    {
      category: 'Backend',
      items: ['Node.js', 'Express.js', 'REST APIs', 'JWT'],
    },
    {
      category: 'Database',
      items: ['MongoDB', 'MySQL'],
    },
    {
      category: 'Tools',
      items: ['Git', 'GitHub', 'Postman', 'Cloudinary', 'VS Code'],
    },
  ] satisfies SkillGroup[],

  achievements: [
    {
      title: '200+ DSA Problems Solved',
      detail: 'Consistent algorithmic problem solving across LeetCode and GeeksforGeeks.',
      badge: 'DSA',
    },
    {
      title: '1st Prize — Tech Trivia 3.0',
      detail: 'Won first place for technical problem-solving and quiz excellence.',
      badge: 'Winner',
    },
    {
      title: 'Finalist — Binary Hackathon 3.0 (Bi-Blitz)',
      detail: 'Collaborated in a team to build an innovative software solution under hackathon constraints.',
      badge: 'Finalist',
    },
  ] satisfies AchievementItem[],

  leadership: [
    {
      role: 'Technical Member',
      org: 'Logix — Department of Information Technology',
      detail: 'Active technical contributor supporting student-led initiatives and tech sessions.',
    },
    {
      role: 'Event Mentor & Coordinator',
      org: 'RoboWar Technical Event',
      detail: 'Mentored participants during the RoboWar technical event and assisted in event coordination.',
    },
    {
      role: 'Committee Member',
      org: 'Discipline Committee',
      detail: 'Served on the Discipline Committee, ensuring smooth execution of college technical events.',
    },
  ],
} as const;
