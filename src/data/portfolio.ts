export const personal = {
  name: "Boya Teja Srinivasulu",
  title: "Full Stack Developer",
  tagline:
    "Full Stack Developer passionate about creating reliable and user-friendly web solutions. Skilled in MERN stack technologies and focused on writing clean, maintainable code. Pursuing B.Tech in CSE with a CGPA of 9.06.",
  email: "boyateja3541@gmail.com",
  phone: "+91 93929 99309",
  resumeUrl: "/Teja%20Srinivasulu_resume.pdf",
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
    title: "StayEase",
    description:
      "A smart hostel management platform that simplifies room booking, allocation, and student services.",
    longDescription:
      "A smart hostel management platform that simplifies room booking, allocation, and student services.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Socket.io"],
    demo: "#",
    github: "#",
  },
  {
    id: "borewell-detection",
    title: "Tulynx - Perfume Shop",
    description:
      "A modern e-commerce platform for luxury perfumes with a smooth shopping experience.",
    longDescription:
      "A modern e-commerce platform for luxury perfumes with a smooth shopping experience.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    demo: "#",
    github: "#",
  },
  {
    id: "campus-connect",
    title: "CraftSense",
    description:
      "An e-commerce platform that empowers artisans to sell handcrafted products globally.",
    longDescription:
      "An e-commerce platform that empowers artisans to sell handcrafted products globally.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    demo: "#",
    github: "#",
  },
  {
    id: "devboard",
    title: "EndoSense Health Tracker",
    description: "A health tracking application for monitoring mood, stress, and overall wellness.",
    longDescription:
      "A health tracking application for monitoring mood, stress, and overall wellness.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    demo: "#",
    github: "#",
  },
  {
    id: "smart-attendance",
    title: "Chibunova Campus CMS",
    description:
      "A campus management system for handling academic and administrative activities efficiently.",
    longDescription:
      "A campus management system for handling academic and administrative activities efficiently.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    demo: "#",
    github: "#",
  },
  {
    id: "ecommerce-pink",
    title: "Samartha Sethu",
    description:
      "A real-time food donation platform that connects donors and receivers to reduce food waste.",
    longDescription:
      "A real-time food donation platform that connects donors and receivers to reduce food waste.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    demo: "#",
    github: "#",
  },
  {
    id: "emergency-funding-platform",
    title: "Emergency Funding",
    description:
      "A platform built to support emergency fundraising with quick and reliable access to funds.",
    longDescription:
      "Ensures secure verification and handles large user traffic using cloud-based scalability.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "AWS"],
    demo: "#",
    github: "#",
  },
];

export const experience = [
  {
    role: "Web Development Lead",
    org: "ISTE Club @ MBU",
    period: "2024 — Present",
    description:
      "Leading the web development team at ISTE, building and maintaining web platforms while enhancing user experience and managing technical initiatives.",
    achievements: [
      "Developed and maintained the club's website and web features",
      "Improved UI/UX for better user engagement and accessibility",
      "Collaborated with teams to support technical events and activities",
      "Guided members in frontend and web development practices",
    ],
    tags: [
      "Web Development",
      "Leadership",
      "Team Management",
      "UI/UX",
      "Frontend Development",
      "Technical Coordination",
    ],
  },
  {
    role: "Coordinator & Web Team Member",
    org: "Coding Club @ MBU",
    period: "2024 — Present",
    description:
      "Contributing to website development, involved in organizing hackathons, events, and workshops, along with web activities.",
    achievements: [
      "Organized hackathons, workshops, and coding challenges",
      "Created visual content for 10+ technical events",
      "Managed and enhanced the club's website and UI",
      "Improved branding and design consistency",
    ],
    tags: ["Web Development", "Team Collaboration", "Teamwork", "Communication"],
  },
];

export const achievements = [
  {
    category: "Competition",
    title: "NHETIS'25",
    organization: "GRIET College, Hyderabad",
    badge: "3rd Prize • ₹10,000 + AWS",
    year: "2025",
    description:
      "Selected among the top 60 teams from 250+ teams in Round 1. Developed an Emergency Funding Platform. Awarded ₹10,000 cash prize and a special AWS consolation award.",
  },
  {
    category: "Leadership",
    title: "Code Rush 2K25",
    organization: "CSE Department, Mohan Babu University",
    badge: "Event Organizer",
    year: "2025",
    description:
      "Successfully organized and managed a college-level hackathon with 400+ participants from the department. Managed all event activities, including challenges, registrations, judging, and prizes.",
  },
  {
    category: "Leadership",
    title: "Synapse Hackathon",
    organization: "Coding Club, MBU",
    badge: "Event Organizer",
    year: "2025",
    description:
      "Led a team in the Synapse Hackathon, coordinating end-to-end project development under tight deadlines. Managed brainstorming, task allocation, technical planning, prototype building, and the final presentation.",
  },
  {
    category: "Competition",
    title: "Daksh AI Hackathon",
    organization: "SASTRA University",
    badge: "Top 5 Finalist",
    year: "2024",
    description:
      "Secured position in top 5 teams out of 200+ participants in AI/ML focused hackathon.",
  },
  {
    category: "Leadership",
    title: "X-HORIZON Hackathon",
    organization: "Coding Club, MBU",
    badge: "Event Coordinator",
    year: "2025",
    description: "Successfully coordinated and managed technical event with 500+ participants.",
  },
  {
    category: "Competition",
    title: "IITTNIF Ideathon",
    organization: "IIT Tirupati",
    badge: "Top 100 Qualifier",
    year: "2025",
    description:
      'Recognized for the idea "Friendly Borewell Water Detection Device" addressing rural water challenges with low-cost sensor technology.',
  },
];

export const certificates = [
  {
    category: "Certification",
    title: "ServiceNow CSA & CAD",
    issuer: "ServiceNow",
    description:
      "Globally recognized certifications validating skills in ServiceNow administration and application development.",
    url: "https://www.linkedin.com/posts/boya-teja_mbu-servicenow-csa-activity-7456591053656317952-Op2L",
  },
  {
    category: "Certification",
    title: "AWS Academy Cloud Foundations",
    issuer: "AWS Academy",
    description:
      "Completed foundational AWS cloud course covering core cloud concepts and services.",
    url: "https://www.linkedin.com/posts/boya-teja_aws-awsacademy-cloudfoundations-activity-7391890355945656320-k71Q",
  },
  {
    category: "Certification",
    title: "Oracle OCI Generative AI",
    issuer: "Oracle",
    description:
      "Gained hands-on experience in building and deploying AI models on cloud infrastructure.",
    url: "https://www.linkedin.com/posts/boya-teja_oracle-oci-generativeai-activity-7367179524343529472-TYqL",
  },
  {
    category: "Certification",
    title: "Microsoft Azure Fundamentals",
    issuer: "Microsoft",
    description:
      "Learned cloud computing concepts, service models, and key benefits of cloud adoption.",
    url: "https://www.linkedin.com/posts/boya-teja_microsoftazure-cloudcomputing-azurefundamentals-activity-7343991721506086912-VsQs",
  },
  {
    category: "Certification",
    title: "Figma Bootcamp - LetsUpgrade",
    issuer: "LetsUpgrade",
    description: "Completed a hands-on UI/UX design bootcamp focusing on design and prototyping.",
    url: "https://www.linkedin.com/posts/boya-teja_figma-letsupgrade-uiuxdesign-activity-7352745502565654528-Jbpn",
  },
  {
    category: "Certification",
    title: "Git & GitHub Bootcamp - LetsUpgrade",
    issuer: "LetsUpgrade",
    description:
      "Learned version control, collaboration, and GitHub workflows through practical training.",
    url: "https://www.linkedin.com/posts/boya-teja_git-github-versioncontrol-activity-7305929214912798720-c3Vt",
  },
  {
    category: "Achievement",
    title: "Web Development Intern - Skill Forge",
    issuer: "Skill Forge",
    description:
      "Worked on real-world full-stack projects, improving skills in frontend and backend development.",
    url: "https://www.linkedin.com/posts/boya-teja_internshipcompleted-webdevelopment-fullstackdeveloper-activity-7183019890541301762-E1d7",
  },
  {
    category: "Achievement",
    title: "Web Development Internship - ApexPlanet",
    issuer: "ApexPlanet",
    description:
      "Completed internship in PHP & MySQL, gaining hands-on experience in building dynamic web applications.",
    url: "https://www.linkedin.com/posts/boya-teja_apexplanet-webdevelopment-internshipcompletion-activity-7410614251092054016-YYdK",
  },
];
