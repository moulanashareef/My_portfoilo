import {
  Code2,
  Brain,
  Database,
  Palette,
  Cpu,
  Cloud,
  GitBranch,
  Layers,
  Terminal,
  Boxes,
  Globe,
  ShieldCheck,
  Server,
  Wrench,
} from 'lucide-react';

export type Skill = {
  name: string;
  level: number; // 0-100
  icon: typeof Code2;
};

export type SkillCategory = {
  title: string;
  icon: typeof Code2;
  skills: Skill[];
};

export type Project = {
  title: string;
  blurb: string;
  description: string;
  tags: string[];
  gradient: string;
  year: string;
  link?: string;
};

export type EducationItem = {
  institution: string;
  degree: string;
  period: string;
  description: string;
  gpa?: string;
  highlights: string[];
};

export type ExperienceItem = {
  role: string;
  organization: string;
  period: string;
  description: string;
  bullets: string[];
};

export type Achievement = {
  title: string;
  issuer: string;
  year: string;
  icon: typeof Code2;
};

export const profile = {
  name: 'Shaik Moulana Shareef',
  tagline: 'Computer Science Engineering Student & Full-Stack Developer',
  location: 'Hyderabad, India',
  email: 'nawabsonu789@gmail.com',
  resumeUrl: '#',
  intro:
    'A passionate Computer Science Engineering student focused on C++, Data Structures & Algorithms, and full-stack web development. Eager to learn, build, and contribute to real-world projects.',
  socials: [
    { label: 'GitHub', href: 'https://github.com', handle: '@shaikmoulana' },
    { label: 'LinkedIn', href: 'https://linkedin.com', handle: '/in/shaikmoulana' },
    { label: 'Twitter', href: 'https://twitter.com', handle: '@shaikmoulana' },
  ],
};

export const stats = [
  { value: '75.2%', label: 'B.Tech CGPA' },
  { value: '87.8%', label: '10th Score' },
  { value: '3', label: 'Education levels' },
  { value: '2028', label: 'Graduating' },
];

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming Languages',
    icon: Terminal,
    skills: [
      { name: 'C++', level: 85, icon: Code2 },
      { name: 'JavaScript', level: 75, icon: Code2 },
      { name: 'HTML & CSS', level: 80, icon: Code2 },
      { name: 'SQL', level: 70, icon: Database },
    ],
  },
  {
    title: 'Data Structures & Algorithms',
    icon: Brain,
    skills: [
      { name: 'Arrays & Strings', level: 82, icon: Layers },
      { name: 'Linked Lists & Trees', level: 78, icon: GitBranch },
      { name: 'Graphs & Dynamic Programming', level: 70, icon: Brain },
      { name: 'Sorting & Searching', level: 80, icon: Cpu },
    ],
  },
  {
    title: 'Full-Stack Development',
    icon: Server,
    skills: [
      { name: 'React', level: 72, icon: Boxes },
      { name: 'Node.js', level: 68, icon: Cpu },
      { name: 'Express.js', level: 65, icon: Server },
      { name: 'MongoDB', level: 68, icon: Database },
      { name: 'REST APIs', level: 72, icon: Server },
    ],
  },
  {
    title: 'Tools & Practices',
    icon: Wrench,
    skills: [
      { name: 'Git & GitHub', level: 78, icon: GitBranch },
      { name: 'VS Code', level: 88, icon: Code2 },
      { name: 'Postman', level: 72, icon: Wrench },
      { name: 'Problem Solving', level: 82, icon: Brain },
      { name: 'Responsive Design', level: 75, icon: Palette },
    ],
  },
];

export const projects: Project[] = [
  {
    title: 'Personal Portfolio Website',
    blurb: 'A responsive portfolio built with React and Tailwind CSS to showcase my skills and projects.',
    description:
      'A modern, animated single-page portfolio website featuring smooth scroll navigation, dark theme design, and sections for education, skills, projects, and contact. Built as a front-end project to practice React and Tailwind CSS.',
    tags: ['React', 'Tailwind CSS', 'JavaScript', 'Responsive'],
    gradient: 'from-brand-500/30 to-brand-700/10',
    year: '2025',
    link: '#',
  },
  {
    title: 'DSA Practice Tracker',
    blurb: 'A C++ console application to track solved DSA problems by topic and difficulty.',
    description:
      'A command-line tool that helps track Data Structures and Algorithms practice progress. Supports adding problems by topic and difficulty, viewing statistics, and generating a study report. Implemented using C++ STL and file handling.',
    tags: ['C++', 'DSA', 'STL', 'Console App'],
    gradient: 'from-accent-500/30 to-accent-700/10',
    year: '2025',
    link: '#',
  },
  {
    title: 'Student Management System',
    blurb: 'A full-stack web app to manage student records, marks, and attendance.',
    description:
      'A CRUD web application for managing student data including personal details, marks, and attendance. Built with a React front-end, Node.js/Express back-end, and MongoDB database. Features search, filter, and export functionality.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    gradient: 'from-sky-500/30 to-sky-700/10',
    year: '2024',
    link: '#',
  },
  {
    title: 'Weather App',
    blurb: 'A weather application that fetches live data from a public API and displays forecasts.',
    description:
      'A responsive weather web app that fetches real-time weather data from a public API and displays current conditions and a 5-day forecast. Built with JavaScript and integrated with the OpenWeather API.',
    tags: ['JavaScript', 'REST API', 'HTML/CSS', 'API Integration'],
    gradient: 'from-violet-500/30 to-violet-700/10',
    year: '2024',
    link: '#',
  },
];

export const education: EducationItem[] = [
  {
    institution: 'Annamacharya Institute of Technology and Science',
    degree: 'B.Tech — Computer Science Engineering',
    period: '2024 — 2028 (Expected)',
    gpa: '75.2%',
    description:
      'Pursuing a Bachelor of Technology in Computer Science Engineering. Focusing on core CS fundamentals, data structures, full-stack development, and software engineering practices.',
    highlights: [
      'Coursework: Data Structures, Algorithms, DBMS, Operating Systems, Web Technologies, OOP',
      'Building hands-on projects in C++ and full-stack web development',
      'Actively practicing DSA problems on competitive programming platforms',
    ],
  },
  {
    institution: 'Krishnaveni Junior College, Macherla, A.P.',
    degree: 'Intermediate (12th) — Science Stream',
    period: '2022',
    gpa: '70.7%',
    description:
      'Completed higher secondary education in the Science stream with Mathematics, Physics, and Chemistry.',
    highlights: [
      'Studied Mathematics, Physics, and Chemistry at the intermediate level',
      'Developed a strong foundation in analytical and problem-solving skills',
    ],
  },
  {
    institution: 'Z P High School, Thumrukota, Rentachintala (Mandal), A.P.',
    degree: 'Secondary School (10th)',
    period: '2020',
    gpa: '87.8%',
    description:
      'Completed secondary schooling with a strong academic record, scoring 87.8% in the board examinations.',
    highlights: [
      'Achieved 87.8% in the 10th board examinations',
      'Built a foundation in mathematics and science that sparked an interest in engineering',
    ],
  },
];

export const experience: ExperienceItem[] = [
  {
    role: 'Fresher — Seeking Opportunities',
    organization: 'Open to Internships & Entry-Level Roles',
    period: '2024 — Present',
    description:
      'Currently a pre-final year student actively building skills through coursework and personal projects. Seeking internship opportunities to apply my knowledge in real-world settings.',
    bullets: [
      'Building full-stack web projects with React, Node.js, and MongoDB',
      'Practicing Data Structures & Algorithms in C++ daily on coding platforms',
      'Actively looking for software development internships and entry-level roles',
      'Eager to learn new technologies and contribute to team projects',
    ],
  },
  {
    role: 'Academic Projects & Self-Learning',
    organization: 'Self-Directed Learning',
    period: '2024 — Present',
    description:
      'Developing practical skills through hands-on projects and self-study alongside academic coursework.',
    bullets: [
      'Built a Student Management System using the MERN stack',
      'Created a weather application integrating a public REST API',
      'Developing a DSA practice tracker in C++ to strengthen problem-solving skills',
      'Learning full-stack development through online courses and documentation',
    ],
  },
];

export const achievements: Achievement[] = [
  { title: '87.8% in 10th Board Exams', issuer: 'Z P High School', year: '2020', icon: Brain },
  { title: 'Strong DSA Foundation in C++', issuer: 'Self-Study', year: '2024', icon: Cpu },
  { title: 'Full-Stack Development', issuer: 'Self-Directed Learning', year: '2025', icon: Layers },
  { title: 'B.Tech CSE — 75.2%', issuer: 'Annamacharya Institute', year: '2024', icon: ShieldCheck },
  { title: 'API Integration Skills', issuer: 'Project Work', year: '2024', icon: Globe },
  { title: 'Responsive Web Design', issuer: 'Project Work', year: '2025', icon: Palette },
];

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];
