export interface Education {
  id: string;
  level: string;
  degree: string;
  school: string;
  year?: string;
  description?: string;
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  tech: string[];
  link?: string;
  github?: string;
  image?: string;
  featured?: boolean;
}

export interface Skill {
  name: string;
  category: "frontend" | "backend" | "tools" | "database" | "other";
  proficiency: number;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  description: string[];
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const portfolioData = {
  name: "Vaishanvi Kumari",
  title: "Full Stack Developer",
  tagline: "Building digital experiences with code and creativity",
  phone: "6202169845",
  email: "vaishnavikumari04062004@gmail.com",
  address: "AT+P.O-NARMA (WEST) MUZAFFARPUR - 843129",
  socials: {
    github: "https://github.com/vaishanvikumari",
    linkedin: "https://linkedin.com/in/vaishanvikumari",
    twitter: "https://twitter.com/vaishanvikumari",
  },
  bio: "I'm a passionate full-stack developer with expertise in modern web technologies. I love creating beautiful, performant, and user-friendly applications that solve real-world problems.",
  
  education: [
    {
      id: "edu-1",
      level: "10th",
      degree: "High School",
      school: "RAM PYARI HIGH SCHOOL, NARMA MUZAFFARPUR",
      year: "2019",
      description: "Completed secondary education with focus on science and mathematics",
    },
    {
      id: "edu-2",
      level: "12th",
      degree: "Intermediate",
      school: "VISHNU DEV NARAYAN SINGH INTER COLLEGE",
      year: "2021",
      description: "Completed higher secondary education with science stream",
    },
    {
      id: "edu-3",
      level: "UG",
      degree: "Bachelor's Degree",
      school: "ARCADE BUSINESS COLLEGE, RAJENDRA NAGAR, PATNA",
      year: "2024",
      description: "Pursuing undergraduate degree with focus on computer applications",
    },
  ] as Education[],
  
  projects: [
    {
      id: "proj-1",
      title: "GIRLS HOSTEL MANAGEMENT SYSTEM",
      summary: "A comprehensive hostel management solution featuring admissions, room allocations, attendance tracking, and fee management dashboard. Built with modern web technologies for seamless hostel administration.",
      tech: ["Next.js", "TypeScript", "React", "Node.js", "PostgreSQL"],
      link: "",
      github: "",
      featured: true,
    },
    {
      id: "proj-2",
      title: "E-Commerce Platform",
      summary: "A fully responsive e-commerce solution with product management, cart functionality, secure checkout, and order tracking. Features admin dashboard for inventory management.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
      link: "",
      github: "",
      featured: true,
    },
    {
      id: "proj-3",
      title: "Task Management App",
      summary: "A collaborative task management application with real-time updates, team workspaces, and progress tracking. Includes Kanban boards and timeline views.",
      tech: ["React", "Firebase", "Tailwind CSS", "WebSockets"],
      link: "",
      github: "",
      featured: false,
    },
  ] as Project[],
  
  skills: [
    { name: "React", category: "frontend", proficiency: 90 },
    { name: "TypeScript", category: "frontend", proficiency: 85 },
    { name: "Next.js", category: "frontend", proficiency: 85 },
    { name: "JavaScript", category: "frontend", proficiency: 90 },
    { name: "HTML/CSS", category: "frontend", proficiency: 95 },
    { name: "Tailwind CSS", category: "frontend", proficiency: 90 },
    { name: "Three.js", category: "frontend", proficiency: 70 },
    { name: "Node.js", category: "backend", proficiency: 80 },
    { name: "Express", category: "backend", proficiency: 80 },
    { name: "Python", category: "backend", proficiency: 70 },
    { name: "REST APIs", category: "backend", proficiency: 85 },
    { name: "PostgreSQL", category: "database", proficiency: 75 },
    { name: "MongoDB", category: "database", proficiency: 75 },
    { name: "Firebase", category: "database", proficiency: 70 },
    { name: "Git", category: "tools", proficiency: 85 },
    { name: "Docker", category: "tools", proficiency: 65 },
    { name: "VS Code", category: "tools", proficiency: 90 },
    { name: "Figma", category: "tools", proficiency: 70 },
  ] as Skill[],
  
  experience: [
    {
      id: "exp-1",
      title: "Full Stack Developer",
      company: "Freelance",
      location: "Remote",
      startDate: "2023",
      current: true,
      description: [
        "Developed custom web applications for clients using React and Node.js",
        "Implemented responsive designs following modern UI/UX principles",
        "Collaborated with clients to gather requirements and deliver solutions",
        "Optimized application performance and maintained code quality",
      ],
    },
    {
      id: "exp-2",
      title: "Web Development Intern",
      company: "Tech Startup",
      location: "Patna, India",
      startDate: "2022",
      endDate: "2023",
      description: [
        "Assisted in building and maintaining company web applications",
        "Learned modern development practices and agile methodologies",
        "Participated in code reviews and team collaboration",
        "Contributed to frontend development using React and CSS",
      ],
    },
  ] as Experience[],
  
  certificates: [],
  publicWorks: [],
};

export type PortfolioData = typeof portfolioData;
