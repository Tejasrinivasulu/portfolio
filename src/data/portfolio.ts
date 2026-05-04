export const personal = {
  name: "Boya Teja Srinivasulu",
  title: "Full Stack Developer",
  tagline: "Building scalable and modern web applications.",
  email: "boyateja3541@gmail.com",
  phone: "+91 93929 99309",
  resumeUrl: "#",
  linkedin: "https://www.linkedin.com/in/boya-teja/",
  github: "https://github.com/Tejasrinivasulu/",
};

export const skillCategories = [
  {
    title: "Frontend",
    icon: "Layout",
    skills: [
      { name: "HTML / CSS", level: 95 },
      { name: "JavaScript", level: 90 },
      { name: "React.js", level: 88 },
      { name: "Tailwind CSS", level: 92 },
    ],
  },
  {
    title: "Backend",
    icon: "Server",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 82 },
      { name: "REST APIs", level: 88 },
    ],
  },
  {
    title: "Database",
    icon: "Database",
    skills: [
      { name: "MongoDB", level: 85 },
      { name: "SQL", level: 80 },
      { name: "DBMS", level: 82 },
    ],
  },
  {
    title: "Programming",
    icon: "Code2",
    skills: [
      { name: "Java", level: 88 },
      { name: "DSA", level: 84 },
      { name: "Problem Solving", level: 90 },
    ],
  },
  {
    title: "Tools & Others",
    icon: "Wrench",
    skills: [
      { name: "Git / GitHub", level: 90 },
      { name: "VS Code", level: 95 },
      { name: "Excel", level: 80 },
      { name: "Power BI", level: 75 },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: "Cloud",
    skills: [
      { name: "AWS", level: 78 },
      { name: "Git", level: 90 },
      { name: "CI/CD", level: 72 },
      { name: "Docker", level: 70 },
    ],
  },
] as const;

export type Project = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  demo: string;
  github: string;
};

export const projects: Project[] = [
  {
    id: "emergency-funding",
    title: "Emergency Funding Platform",
    description: "Crisis-time crowdfunding portal with instant verification and AWS-backed scaling.",
    longDescription: "Built during NHETIS'25 — an end-to-end emergency funding platform with secure donor flows, KYC verification, real-time analytics, and AWS infrastructure. Won 3rd Prize and AWS Award.",
    tech: ["React", "Node.js", "MongoDB", "AWS"],
    demo: "#",
    github: "#",
  },
  {
    id: "borewell-detection",
    title: "Borewell Water Detection",
    description: "ML-driven groundwater detection assistant for rural villages.",
    longDescription: "Selected in IITTNIF Ideathon Top 100. Combines geospatial data and ML predictions to recommend optimal borewell locations.",
    tech: ["Python", "ML", "React", "MapBox"],
    demo: "#",
    github: "#",
  },
  {
    id: "campus-connect",
    title: "Campus Connect",
    description: "All-in-one student portal for events, clubs, and announcements.",
    longDescription: "MERN-stack student portal with role-based access, club management, event RSVPs, and a notification system.",
    tech: ["React", "Express", "MongoDB", "Tailwind"],
    demo: "#",
    github: "#",
  },
  {
    id: "devboard",
    title: "DevBoard",
    description: "Personal developer dashboard with GitHub stats and snippets.",
    longDescription: "Aggregates GitHub activity, leetcode streaks, and personal code snippets into a single calm dashboard.",
    tech: ["React", "TypeScript", "Tailwind"],
    demo: "#",
    github: "#",
  },
  {
    id: "smart-attendance",
    title: "Smart Attendance",
    description: "Face-recognition attendance with admin analytics.",
    longDescription: "Python + OpenCV based face recognition attendance system with a React admin dashboard for analytics.",
    tech: ["Python", "OpenCV", "React", "Flask"],
    demo: "#",
    github: "#",
  },
  {
    id: "ecommerce-pink",
    title: "Blossom — E-commerce",
    description: "Boutique storefront with cart, payments, and admin.",
    longDescription: "A full e-commerce experience with product catalog, cart, Stripe checkout, order tracking, and admin dashboard.",
    tech: ["Next.js", "Stripe", "PostgreSQL"],
    demo: "#",
    github: "#",
  },
];

export const experience = [
  {
    role: "Coordinator",
    org: "ISTE Student Chapter",
    period: "2024 — Present",
    description: "Lead technical events and workshops, mentor junior members, and coordinate inter-college collaborations.",
  },
  {
    role: "Organizer",
    org: "Coding Club",
    period: "2023 — Present",
    description: "Organized coding contests, weekly DSA sessions, and project showcases for 200+ active members.",
  },
];

export const achievements = [
  {
    title: "NHETIS'25 — GRIET, Hyderabad",
    badge: "3rd Prize • ₹10,000 + AWS",
    year: "2025",
    description: "Top 60 out of 250+ teams. Built an Emergency Funding Platform.",
  },
  {
    title: "Code Rush 2K25 — MBU",
    badge: "Event Organizer",
    year: "2025",
    description: "Successfully managed 400+ participants across multiple tracks.",
  },
  {
    title: "Synapse Hackathon — MBU",
    badge: "Team Lead",
    year: "2025",
    description: "Led the full project lifecycle from ideation to demo day.",
  },
  {
    title: "Daksh AI Hackathon — SASTRA University",
    badge: "Top 5 Finalist",
    year: "2024",
    description: "Built an AI-driven solution recognised in the national finalist round.",
  },
  {
    title: "X-HORIZON Hackathon",
    badge: "Event Coordinator",
    year: "2025",
    description: "Coordinated logistics and operations for 500+ participants.",
  },
  {
    title: "IITTNIF Ideathon — IIT Tirupati",
    badge: "Top 100 Qualifier",
    year: "2025",
    description: "Pitched a Borewell Water Detection idea selected from a national pool.",
  },
];

export const certificates = [
  { title: "Full Stack Web Development", issuer: "Coursera", url: "https://www.linkedin.com" },
  { title: "AWS Cloud Practitioner Essentials", issuer: "AWS", url: "https://www.linkedin.com" },
  { title: "Java Programming Masterclass", issuer: "Udemy", url: "https://www.linkedin.com" },
  { title: "Data Structures & Algorithms", issuer: "GeeksforGeeks", url: "https://www.linkedin.com" },
  { title: "MongoDB for Developers", issuer: "MongoDB University", url: "https://www.linkedin.com" },
  { title: "Power BI Data Analyst", issuer: "Microsoft", url: "https://www.linkedin.com" },
];
