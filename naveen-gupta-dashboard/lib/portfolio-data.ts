import type { LucideIcon } from "lucide-react";
import { User, FileText, Code2, Briefcase, Mail, Sparkles, MapPin, Award, GraduationCap } from "lucide-react";

export type SectionId = "personal" | "resume" | "skills" | "projects" | "contact";

export interface OrbitSection {
  id: SectionId;
  title: string;
  badge: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  color: string; // Accent color hex or Tailwind class
}

export const orbitSections: OrbitSection[] = [
  {
    id: "personal",
    title: "Personal Info",
    badge: "About Me",
    subtitle: "Bio & Background",
    description: "Personal introduction, location, education summary, and core values.",
    icon: User,
    color: "#6366f1", // Indigo
  },
  {
    id: "resume",
    title: "Resume",
    badge: "Experience & Certs",
    subtitle: "Career & Credentials",
    description: "Detailed resume breakdown, education timeline, and certifications.",
    icon: FileText,
    color: "#f59e0b", // Amber
  },
  {
    id: "skills",
    title: "Skills & Tech Stack",
    badge: "Core Strengths",
    subtitle: "Tools & Frameworks",
    description: "Technical proficiency, programming languages, libraries, and tools.",
    icon: Code2,
    color: "#38bdf8", // Sky Blue
  },
  {
    id: "projects",
    title: "Projects",
    badge: "Featured Work",
    subtitle: "Built Systems",
    description: "Showcase of key projects, architecture highlights, and live links.",
    icon: Briefcase,
    color: "#a855f7", // Purple
  },
  {
    id: "contact",
    title: "Connect & Contact",
    badge: "Get in Touch",
    subtitle: "Socials & Direct Mail",
    description: "Contact form, email address, GitHub, LinkedIn, and social profiles.",
    icon: Mail,
    color: "#10b981", // Emerald
  },
];

export const personalInfoData = {
  name: "Naveen Gupta",
  title: "AI & Full-Stack Developer",
  location: "Rohini, Delhi, India",
  badgeText: "🚀 Driven by Curiosity · Building Intelligent Systems",
  bio: "B.Tech CSE, BPIT (9.3 CGPA). Agentic AI & RAG systems, LangChain/LangGraph — grounded in DSA and full-stack development.",
  highlights: [
    { label: "Degree / Program", value: "B.Tech CSE (2023–2027)" },
    { label: "Institution", value: "BPIT, Delhi — CGPA 9.3/10.0" },
    { label: "Core Specialty", value: "Agentic RAG & Hybrid Retrieval" },
    { label: "Contact", value: "naveengupta0378@gmail.com" },
  ],
};

export const resumeData = {
  downloadUrl: "https://drive.google.com/file/d/1UCqTdX0X4PtSIogwMKFt6xR8Bou2LlXW/view?usp=sharing",
  summary: "Computer Science & Engineering student with a 9.3/10.0 CGPA at BPIT, Delhi. Proven track record building production-grade agentic AI systems, hybrid RAG pipelines, ML models, and full-stack web applications.",
  education: [
    {
      degree: "Bachelor of Technology, Computer Science & Engineering",
      institution: "Bhagwan Parshuram Institute of Technology (BPIT), Delhi, India",
      period: "Sep 2023 – June 2027",
      details: "Maintained a strong CGPA of 9.3 / 10.0 throughout B.Tech CSE. Built independent projects spanning full-stack, classical ML, NLP, and agentic AI.",
    },
    {
      degree: "Senior Secondary Education (Class XII & Class X)",
      institution: "Titiksha Public School (CBSE), Delhi, India",
      period: "2020 – 2022",
      details: "Class XII (2022): 90.04% | Class X (2020): 91.0%",
    },
  ],
  certifications: [
    {
      name: "Agentic AI Foundations Associate",
      issuer: "Oracle",
      details: "AI agent concepts, building agents with LangChain, and OpenAI agent development capabilities.",
    },
    {
      name: "Artificial Intelligence & Machine Learning",
      issuer: "Samsung Innovation Campus",
      details: "Comprehensive certification program covering foundational AI, Machine Learning algorithms, and practical implementation.",
    },
    {
      name: "Machine Learning Training",
      issuer: "Winnovation",
      details: "Supervised ML algorithms, model evaluation techniques, hyperparameter tuning, and deployment strategies.",
    },
  ],
  experience: [
    {
      role: "AI & Full-Stack Project Developer",
      company: "Independent Projects & Hackathons",
      period: "2023 — Present",
      description: "Delivered end-to-end full-stack and AI/ML solutions under strict time constraints in multiple hackathons and independent builds.",
    },
  ],
};

export const skillsData = {
  categories: [
    {
      name: "LLM & Agentic AI",
      skills: ["LangChain", "LangGraph", "Groq API", "RAG Systems", "Hybrid Search"],
    },
    {
      name: "Languages & Core",
      skills: ["Python", "C", "C++", "SQL", "JavaScript", "HTML/CSS"],
    },
    {
      name: "AI / ML & NLP",
      skills: ["NLP", "OpenCV", "Supervised Learning", "Unsupervised Learning", "ANN", "CNN"],
    },
    {
      name: "Frameworks & Tools",
      skills: ["FastAPI", "Flask", "Rasa", "Streamlit", "Gradio", "Bootstrap", "Git"],
    },
    {
      name: "Databases & Deployment",
      skills: ["MySQL", "ChromaDB", "Railway", "Vercel", "Render"],
    },
  ],
};

export const projectsData = [
  {
    id: "tour-sathi",
    title: "Tour Sathi",
    category: "Agentic RAG Chatbot | Team Size: 1",
    description: "Built an agentic RAG tourism assistant using LangGraph's ReAct pattern to orchestrate 14 specialized tools over a Groq-hosted LLM. Designed a hybrid retrieval pipeline combining ChromaDB semantic search with BM25 keyword search fused via Reciprocal Rank Fusion. Exposed via FastAPI backend with API-key auth, rate limiting, and response caching; built a Streamlit frontend.",
    tags: ["FastAPI", "LangChain", "LangGraph", "ChromaDB", "Groq", "Streamlit"],
    liveUrl: "",
    githubUrl: "",
  },
  {
    id: "ayursutra",
    title: "Ayursutra",
    category: "AI-Powered Doctor Scheduling Platform | Team Size: 5",
    description: "Built a doctor appointment portal with an integrated Rasa conversational AI chatbot for natural language patient interaction. Architected the Flask backend for session management, scheduling logic, and secure patient data handling. Developed an NLP pipeline with intent recognition and slot filling to enable end-to-end automated appointment booking.",
    tags: ["Flask", "Rasa", "Python", "NLP"],
    liveUrl: "https://drive.google.com/drive/folders/1BYaS6gxaHm-2ga8VH5V6JFkS3UqtotEn",
    githubUrl: "",
    liveLabel: "Demo Video",
  },
  {
    id: "movie-rec",
    title: "Movie Recommendation System",
    category: "Content-Based Recommendation Engine | Team Size: 1",
    description: "Built a content-based recommendation engine using TF-IDF vectorization and cosine similarity on movie metadata. Designed a RESTful API using FastAPI to serve real-time movie recommendations based on user-provided inputs.",
    tags: ["FastAPI", "NLP", "Python", "TF-IDF", "Cosine Similarity"],
    liveUrl: "https://movie-recommendation-app-pvu3.onrender.com/",
    githubUrl: "",
  },
  {
    id: "todo-app",
    title: "Todo App",
    category: "Flask-Based Web Application | Team Size: 1",
    description: "Developed a full-stack task management web application built with Flask, HTML/CSS, and SQLite/relational database storage for efficient task tracking and CRUD operations.",
    tags: ["Flask", "Python", "HTML/CSS", "SQLite"],
    liveUrl: "https://todo-app-o1n9.onrender.com/",
    githubUrl: "",
  },
  {
    id: "cardio-risk",
    title: "Cardio Risk Prediction App",
    category: "ML-Powered Cardiovascular Risk Classifier | Team Size: 1",
    description: "Developed a cardiovascular risk prediction model achieving high accuracy on clinical data. Built and deployed a Flask web application with an intuitive interface for real-time patient risk assessment.",
    tags: ["Flask", "Supervised Learning", "Python"],
    liveUrl: "",
    githubUrl: "",
  },
  {
    id: "datahub",
    title: "DataHub",
    category: "Full-Stack Database Management Platform | Team Size: 4",
    description: "Developed a full-stack platform enabling users to manage databases through a responsive web interface built with Flask and MySQL. Designed normalized relational schemas and implemented efficient CRUD operations with complex SQL query support.",
    tags: ["Flask", "MySQL", "SQL"],
    liveUrl: "",
    githubUrl: "",
  },
];

export const contactData = {
  email: "naveengupta0378@gmail.com",
  phone: "+91-9899451739",
  github: "https://github.com/ng49-rgb",
  linkedin: "https://linkedin.com/in/naveen-gupta-a446a9352",
  location: "Rohini, Delhi, India",
};
