// Everything personal lives here — edit once, the whole site updates.

const CV_ID = "169hZQ6WpMV8duOvdGhDgl3O1oQEvx9d6";
const RESUME_ID = "1YZfl6qPedfzRX0fnchnlJDF6rieelqbz";

export const PROFILE = {
  name: "Haseeb Afzal",
  firstName: "Haseeb",
  title: "Full Stack Developer & AI Engineer",
  location: "Lahore, Pakistan",
  email: "haseebafzal99999@gmail.com",
  phone: "+92 340 4630638",
  phoneHref: "tel:+923404630638",
  whatsapp: "https://wa.me/923404630638",
  linkedin: "https://www.linkedin.com/in/haseebafzal1/",
  github: "https://github.com/haseebafzal9999",
  photo: "/haseeb.webp",
  cv: {
    view: `https://drive.google.com/file/d/${CV_ID}/view`,
    download: `https://drive.google.com/uc?export=download&id=${CV_ID}`,
    file: "/Haseeb_Afzal_CV.pdf",
  },
  resume: {
    view: `https://drive.google.com/file/d/${RESUME_ID}/view`,
    download: `https://drive.google.com/uc?export=download&id=${RESUME_ID}`,
    file: "/Haseeb_Afzal_Resume.pdf",
  },
  /** Rotating specialities in the hero */
  specialities: [
    "ASP.NET Core & .NET MVC",
    "FastAPI backends",
    "Generative AI & LLM apps",
    "Agentic AI with LangGraph",
    "RAG systems",
    "Zapier & Twilio automation",
  ],
  openTo: "Open to Software Engineering internships — backend, full stack & AI engineering",
  bio: [
    "I'm a Full Stack Developer and AI Engineer from Lahore with 1.5+ years of hands-on experience delivering client projects with .NET, FastAPI, React, Angular, and AI.",
    "I build production-grade systems with ASP.NET Core, MVC, and Clean Architecture, and AI-integrated applications using Large Language Models (LLMs), Generative AI, Agentic AI, Retrieval-Augmented Generation (RAG), LangChain, LangGraph, and LangSmith. I also automate business workflows with Zapier, Twilio, and webhooks.",
  ],
};

export const FOCUS = [
  { title: "Generative AI", text: "LLM-powered features, RAG pipelines, and voice agents built on OpenAI, Retell AI and ElevenLabs." },
  { title: "Agentic AI", text: "Multi-step agentic workflows with LangChain and LangGraph, traced and evaluated with LangSmith." },
  { title: ".NET & MVC", text: "ASP.NET Core Web API and MVC with Entity Framework Core, Clean Architecture and role-based security." },
  { title: "FastAPI & Python", text: "Multi-tenant FastAPI backends with JWT, PostgreSQL and clean REST APIs for AI and automation." },
];

export interface SkillGroup {
  title: string;
  items: string[];
}

export const SKILLS: SkillGroup[] = [
  { title: "Programming Languages", items: ["C#", "Python", "C++", "JavaScript", "SQL"] },
  {
    title: "Backend Development",
    items: ["ASP.NET Core", ".NET MVC", "Web API", "FastAPI", "RESTful APIs", "Entity Framework Core", "JWT", "Refresh Tokens", "Role-Based Authorization", "Clean Architecture", "Repository Pattern", "Service Layer Architecture", "Multi-Tenant Architecture"],
  },
  { title: "AI & LLM", items: ["Large Language Models (LLMs)", "Generative AI", "Agentic AI", "RAG", "LangChain", "LangGraph", "LangSmith", "OpenAI GPT-4.1", "ElevenLabs", "Retell AI"] },
  { title: "Frontend Development", items: ["Angular", "React", "Vite", "React Router", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS", "JavaScript", "Recharts"] },
  { title: "Databases", items: ["SQL Server", "PostgreSQL", "MongoDB", "Entity Framework Core"] },
  { title: "Automation & Integration", items: ["Zapier", "Twilio SMS API", "Systeme.io", "Webhooks", "Google Sheets", "Google Workspace", "Postman", "Swagger", "HMAC Authentication"] },
  { title: "Machine Learning & Data", items: ["Pandas", "NumPy", "Matplotlib", "scikit-learn", "BeautifulSoup"] },
  { title: "Tools & Platforms", items: ["Git", "GitHub", "GitLab", "Docker", "Visual Studio", "VS Code", "Shopify"] },
];

export interface Job {
  role: string;
  company: string;
  place: string;
  period: string;
  current?: boolean;
  points: string[];
}

export const EXPERIENCE: Job[] = [
  {
    role: "Full Stack Developer (.NET, FastAPI and AI)",
    company: "ApexAutoSoft",
    place: "Remote",
    period: "Sep 2025 – Present",
    current: true,
    points: [
      "Build full stack client applications using ASP.NET Core MVC and Web API with React and Angular frontends, including e-commerce portals, admin dashboards, and service management platforms.",
      "Develop Python FastAPI backends and RESTful APIs with JWT authentication and PostgreSQL for AI-powered and automation-driven client solutions.",
      "Integrate LLM and Generative AI features using OpenAI models, Retrieval-Augmented Generation (RAG), and agentic workflows built with LangChain and LangGraph; trace, debug, and evaluate them with LangSmith.",
      "Implement authentication and role-based authorization flows and design relational database models with Entity Framework Core.",
      "Automate report generation and business workflows for client applications, reducing manual work.",
    ],
  },
  {
    role: "Full Stack Intern (.NET and Angular)",
    company: "ATG Solutions",
    place: "Lahore, Pakistan",
    period: "Jun 2025 – Sep 2025",
    points: [
      "Built and integrated Angular frontend modules with ASP.NET Core backend APIs, implementing role-based access control and reusable component architecture.",
      "Collaborated in an Agile team to deliver feature sprints, perform code reviews, and maintain SQL Server database schemas.",
    ],
  },
  {
    role: "Frontend Intern",
    company: "DevOasis Technologies",
    place: "Lahore, Pakistan",
    period: "Aug 2024 – Sep 2024",
    points: [
      "Developed responsive web interfaces from Figma designs using HTML, CSS, JavaScript, and Bootstrap; contributed to live client sites including Sparkx.",
      "Gained hands-on experience with Shopify Liquid templating and cross-browser compatibility testing.",
    ],
  },
];

export const EDUCATION = {
  degree: "BS Computer Science",
  school: "University of Engineering and Technology (UET), Lahore",
  period: "Sep 2023 – Expected 2027",
  extra: "Teaching Assistant, Programming Fundamentals",
  courses: ["Data Structures and Algorithms", "Object-Oriented Programming", "Database Management Systems", "Operating Systems", "Assembly Language", "Software Engineering"],
};
