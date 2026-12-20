export const profile = {
  name: "Ishan Ekanayaka",
  role: "Associate",
  company: "iTeQ Solution Center",
  location: "Malabe, Sri Lanka",
  status: "Open to Associate and Junior roles",
  headline: ["Building Software.", "Automating Infrastructure.", "Delivering Reliable Systems."],
  summary:
    "I'm an Associate at iTeQ Solution Center and a final-year Information Technology undergraduate at SLIIT, with practical experience in enterprise application development, cloud infrastructure, CI/CD automation and secure application delivery.",
  email: "ishandilhara57@gmail.com",
  phone: "+94 76 837 0886",
  whatsapp: "https://wa.me/94768370886",
  github: "https://github.com/Ishan123888",
  githubUser: "Ishan123888",
  linkedin: "https://www.linkedin.com/in/ishan-ekanayaka-6682ba344",
  cv: "/Ishan_Ekanayaka_CV.pdf",
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const roles = [
  {
    id: "software-devops",
    label: "Software + DevOps",
    title: "Software Engineer with a DevOps mindset",
    pitch: "I build reliable product features and the delivery systems behind them, from APIs and frontends to cloud infrastructure and CI/CD.",
    points: ["Enterprise application development", "Cloud infrastructure and deployment automation", "Secure, observable delivery workflows"],
    skills: ["TypeScript", "Next.js", "Spring Boot", "Google Cloud", "Docker", "CI/CD"],
    cv: profile.cv,
  },
  {
    id: "full-stack",
    label: "Full-Stack Developer",
    title: "Full-Stack Developer",
    pitch: "I turn product requirements into maintainable interfaces, services and integrations with a focus on clean user experiences.",
    points: ["Responsive web and mobile interfaces", "REST API design and integration", "Data-driven enterprise features"],
    skills: ["React", "Next.js", "Node.js", "Java", "MySQL", "MongoDB"],
    cv: profile.cv,
  },
] as const;

export const heroTags = ["Software Engineering", "DevOps & Cloud", "Linux & Docker", "CI/CD", "Cybersecurity"];

export const about = [
  "I'm an Associate at iTeQ Solution Center, where I started as a Full-Stack Developer Intern. I build features for the iManage360 ERP platform and the Gym Sporti Customer, Store and Rider applications.",
  "Alongside development I work on Google Cloud: maintaining the CI/CD pipeline, securing database credentials with Secret Manager and debugging Cloud Run services.",
  "I'm drawn to automation, reliability and security, and I'm aiming to grow into a Software and DevOps engineer who builds scalable, secure systems.",
];

export const impact = [
  { icon: "shield", value: "5", label: "Backend services moved to Secret Manager" },
  { icon: "settings", value: "47", label: "Settings pages fixed for ID pagination" },
  { icon: "phone", value: "3", label: "Gym Sporti apps worked on" },
  { icon: "award", value: "7", label: "Featured projects" },
] as const;

export const experience = {
  org: "iTeQ Solution Center, Sri Lanka",
  roles: [
    { title: "Associate", period: "Dec 2026 – Present", current: true },
    { title: "Full-Stack Developer Intern", period: "Jun 2026 – Nov 2026", current: false },
  ],
  points: [
    "Developed billing, payroll and fleet management features for the iManage360 ERP platform.",
    "Maintained the Google Cloud CI/CD pipeline and configured Workload Identity Federation for GitHub Actions.",
    "Migrated database passwords for five backend services from plaintext variables to Google Secret Manager.",
    "Debugged Cloud Run services, fixing Cloud SQL connection, CORS and schema drift issues.",
    "Fixed frontend defects, including sequential ID pagination across 47 settings pages.",
    "Developed features and integrated APIs for the Gym Sporti Customer, Store and Rider applications.",
  ],
};

export type Project = {
  name: string;
  tag: string;
  icon: "cloud" | "network" | "shield" | "heart" | "shop" | "users" | "workflow" | "iot";
  text: string;
  contribution?: string;
  features: string[];
  stack: string[];
  demo?: string;
  github?: string;
};

// Only verified links are set. Add `github` / `demo` per project once you have the real URLs.
export const projects: Project[] = [
  {
    name: "DevOps Calculator",
    tag: "DevOps",
    icon: "workflow",
    text: "Practical DevOps project covering CI/CD, containerization, infrastructure automation and monitoring.",
    features: ["CI/CD automation", "Containerization", "Infrastructure automation", "Monitoring dashboards"],
    stack: ["Docker", "Jenkins", "GitHub Actions", "Kubernetes", "Terraform", "Ansible", "Prometheus", "Grafana"],
  },
  {
    name: "ERP / Inventory Management System",
    tag: "Enterprise",
    icon: "cloud",
    text: "Modular ERP application deployed to Cloud Run with GitHub Actions.",
    contribution: "Deployed to Cloud Run with a GitHub Actions pipeline.",
    features: ["Modular architecture", "Cloud Run deployment", "GitHub Actions CI/CD"],
    stack: ["Next.js", "NestJS", "MySQL", "Google Cloud Platform"],
  },
  {
    name: "UniSphere Smart Campus Operations Hub",
    tag: "Microservices",
    icon: "network",
    text: "Microservices architecture with REST APIs, including Facility Booking and Notification services.",
    features: ["Microservices with REST APIs", "Facility Booking service", "Notification service", "Service discovery"],
    stack: ["Spring Boot", "Next.js", "Eureka", "MongoDB Atlas"],
    demo: "https://it3030-paf-2026-smart-campus-group.vercel.app/",
  },
  {
    name: "FlowLog Network Threat Detection",
    tag: "Research",
    icon: "shield",
    text: "Academic research project on real-time network flow analysis, log correlation and security alert validation.",
    features: ["Real-time network flow analysis", "Log correlation", "Security alert validation"],
    stack: ["Network analysis", "Log analysis"],
  },
  {
    name: "MediCura Medical Center System",
    tag: "Healthcare",
    icon: "heart",
    text: "Billing and payments linked to inventory, with expense tracking and PDF and Excel reports.",
    features: ["Billing and payments linked to inventory", "Expense tracking", "PDF and Excel reports"],
    stack: ["MongoDB", "Express", "React", "Node.js"],
  },
  {
    name: "Reina Fashion Store",
    tag: "E-commerce",
    icon: "shop",
    text: "Fashion store with Google OAuth, real-time inventory tracking and a responsive interface.",
    contribution: "Rebuilt a legacy store.",
    features: ["Google OAuth", "Real-time inventory tracking", "Responsive UI"],
    stack: ["Next.js", "Supabase", "Tailwind CSS"],
    demo: "https://reina-store.vercel.app/",
  },
  {
    name: "Employee Management System",
    tag: "Desktop",
    icon: "users",
    text: "Desktop application with role-based access control, search and PDF salary reports.",
    features: ["Role-based access control", "Search", "PDF salary reports"],
    stack: ["Java Swing", "MySQL"],
  },
  {
    name: "Smart Car Parking System",
    tag: "IoT",
    icon: "iot",
    text: "IoT-based smart car parking system with a PHP backend hosted locally through an XAMPP server.",
    contribution: "Developed the server-side project flow using PHP and XAMPP.",
    features: ["Parking-slot availability management", "IoT-focused parking workflow", "PHP backend on XAMPP"],
    stack: ["PHP", "XAMPP", "IoT", "MySQL"],
  },
  {
    name: "Transport Management System",
    tag: "Web Application",
    icon: "workflow",
    text: "MVC-based transport management application for driver operations and secure role-based workflows.",
    contribution: "Built the driver management module with CRUD, session management and role-based access.",
    features: ["Driver management", "CRUD operations", "Session management", "Role-based access control"],
    stack: ["JSP", "Servlets", "JDBC", "MySQL", "Tomcat"],
  },
  {
    name: "UniConnect Student Collaboration Platform",
    tag: "Full-Stack",
    icon: "network",
    text: "Student collaboration platform built with a React frontend and Node.js REST backend.",
    contribution: "Led frontend development with state management and performance optimisation.",
    features: ["Student collaboration workflows", "React state management", "REST API integration", "Performance optimisation"],
    stack: ["React", "Node.js", "Express", "MongoDB"],
  },
  {
    name: "MindEase Mobile App",
    tag: "Mobile",
    icon: "heart",
    text: "React Native mobile application designed with smooth navigation across more than 15 interactive screens.",
    contribution: "Designed and developed the application screens and navigation flow.",
    features: ["15+ interactive screens", "Smooth navigation", "Cross-platform mobile experience"],
    stack: ["React Native", "MySQL", "Docker"],
  },
  {
    name: "Gym Sporti Mobile Suite",
    tag: "Mobile Apps",
    icon: "users",
    text: "A connected mobile application suite for Gym Sporti, covering Customer, Store and Rider experiences.",
    contribution: "Developed features and integrated APIs across all three React Native delivery apps.",
    features: ["Customer mobile app", "Store mobile app", "Rider mobile app", "API integration across apps"],
    stack: ["React Native", "Expo", "MongoDB", "Redis", "Docker"],
  },
  {
    name: "Cheetah Mobile App Suite",
    tag: "Mobile Apps",
    icon: "workflow",
    text: "A multi-app mobile platform developed as three connected applications with shared delivery workflows.",
    contribution: "Worked on the React Native application experience and service integrations.",
    features: ["Three connected mobile apps", "Cross-app delivery workflows", "Backend service integration"],
    stack: ["React Native", "Expo", "MongoDB", "Redis", "Docker"],
  },
];

export const skills = [
  { icon: "code", group: "Programming", items: ["C", "C++", "Java", "JavaScript", "TypeScript", "Python", "Kotlin", "SQL", "PHP"] },
  { icon: "box", group: "Development", items: ["Spring Boot", "Node.js", "Express.js", "NestJS", "React", "Next.js", "React Native", "REST APIs"] },
  { icon: "cloud", group: "Cloud & DevOps", items: ["Google Cloud Platform", "Cloud Run", "Cloud SQL", "Secret Manager", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Prometheus", "Grafana", "Jenkins", "Ansible", "IoT Systems"] },
  { icon: "shield", group: "Security & Networking", items: ["Cybersecurity fundamentals", "Network Analysis", "Log Analysis", "Linux", "TCP/IP", "DNS", "SNMP", "LDAP"] },
  { icon: "chart", group: "Data & BI", items: ["Power BI", "Excel", "Pandas", "OLAP", "MDX", "Hadoop"] },
  { icon: "database", group: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB Atlas", "Supabase", "Firebase"] },
] as const;

export const education = {
  degree: "BSc (Hons) in Information Technology",
  school: "SLIIT",
  period: "2023 – Present · Year 4, Semester 1",
  coursework: ["Data Science and Analytics", "Information Assurance and Security", "Network Management", "Database Systems", "Probability and Statistics"],
  alevel: "G.C.E. Advanced Level – Physical Science",
  alevelSubjects: "Combined Mathematics, Physics and Chemistry",
};

// Add `url` (a real certificate link or a file in /public) to show a "View Certificate" link.
export const certifications: { title: string; issuer: string; url?: string }[] = [
  { title: "Python Programming", issuer: "University of Moratuwa" },
  { title: "Web Development", issuer: "University of Moratuwa" },
  { title: "Front-End Development", issuer: "University of Moratuwa" },
  { title: "Java Programming", issuer: "SLIIT and Alison" },
  { title: "AI and Machine Learning, Stages I and II", issuer: "SLIIT" },
];

export const activities = ["School Prefect", "Karate Diploma", "Athletics"];

// Public, non-secret EmailJS identifiers. Override with NEXT_PUBLIC_EMAILJS_* env vars if you rotate them.
export const emailjs = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_lyw30iw",
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_tfgfcq6",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "enFVrQEcG2OLmaq0-",
};
