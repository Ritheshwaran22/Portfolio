// Configuration for Future Personal Profile Image
// Leave empty string ("") until ready to provide an image path such as "/profile.png"
export const PROFILE_IMAGE = "";

// Social Links Configuration
// Add actual URLs when available; when empty, clicking buttons will trigger a polite notification rather than a broken link
export const SOCIAL_LINKS = {
  github: "",
  linkedin: "",
  email: ""
};

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  category: string;
  accent: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: string[];
  description: string;
}

export interface JourneyItem {
  id: string;
  title: string;
  subtitle: string;
  details: string;
  badge: string;
  type: 'education' | 'tech' | 'ai';
}

export const PERSONAL_INFO = {
  name: "Ritheswaran M",
  badge: "AI & DATA SCIENCE",
  mainTitle: "AI & DATA SCIENCE",
  secondaryTitle: "FULL-STACK DEVELOPER",
  roleHeadline: "AI & Data Science Student & Full-Stack Developer",
  shortDescription: "AI & Data Science student building intelligent applications, modern web experiences, and practical solutions with Python and AI.",
  heroDescription: "Building intelligent applications and modern web experiences with Python, Django, React and AI.",
  status: "Open to opportunities",
  location: "India",
  aboutSummary: [
    "I'm an Artificial Intelligence & Data Science student with a strong interest in building practical software using Python, AI, and modern web technologies.",
    "I enjoy learning by building real projects and exploring how AI can be combined with full-stack development to create useful applications."
  ],
  infoCards: [
    {
      title: "Education",
      primary: "B.Tech Artificial Intelligence & Data Science",
      secondary: "Peri Institute of Technology",
      icon: "GraduationCap"
    },
    {
      title: "Focus",
      primary: "AI / ML + Full-Stack Development",
      secondary: "Intelligent systems & web architecture",
      icon: "Target"
    },
    {
      title: "Currently Learning",
      primary: "AI Engineering & LLM Applications",
      secondary: "APIs and Modern Web Development",
      icon: "Sparkles"
    }
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming",
    iconName: "Code2",
    description: "Core algorithmic thinking & software foundations",
    skills: ["Python", "JavaScript", "TypeScript"]
  },
  {
    title: "AI / ML",
    iconName: "BrainCircuit",
    description: "Intelligent models, generative tech & data pipelines",
    skills: ["Machine Learning", "AI Applications", "LLM APIs", "RAG", "AI Agents"]
  },
  {
    title: "Backend",
    iconName: "Server",
    description: "Robust services, routing & scalable APIs",
    skills: ["Django", "Django REST Framework", "FastAPI"]
  },
  {
    title: "Frontend",
    iconName: "Layout",
    description: "Responsive interfaces, fluid interactions & design systems",
    skills: ["HTML", "CSS", "React", "Tailwind CSS"]
  },
  {
    title: "Database",
    iconName: "Database",
    description: "Data persistence, querying & relational structuring",
    skills: ["MySQL", "PostgreSQL"]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "smart-file-organiser",
    number: "01",
    title: "Smart File Organiser",
    tagline: "Intelligent Automated File Lifecycle Management",
    description: "A Django-based application that automatically organizes files into folders based on file types, dates and other rules.",
    technologies: ["Python", "Django", "pathlib", "shutil"],
    category: "Automation & Backend",
    accent: "from-amber-400/20 to-yellow-600/10"
  },
  {
    id: "resume-agent",
    number: "02",
    title: "Resume Agent",
    tagline: "AI-Powered Career Document Synthesis",
    description: "An AI-powered resume application designed to help users manage and work with their resumes through a modern web interface.",
    technologies: ["Django", "Django REST Framework", "React", "JWT", "AI"],
    category: "AI & Full-Stack",
    accent: "from-amber-500/20 to-orange-600/10"
  },
  {
    id: "adaptive-quiz-generator",
    number: "03",
    title: "Adaptive Quiz Generator",
    tagline: "Dynamic Question Tuning Powered by ML",
    description: "An adaptive quiz platform designed to generate questions and adjust the learning experience based on user performance.",
    technologies: ["Python", "FastAPI", "React", "PostgreSQL", "Machine Learning"],
    category: "Machine Learning & Web",
    accent: "from-yellow-400/20 to-amber-600/10"
  }
];

export const JOURNEY: JourneyItem[] = [
  {
    id: "journey-1",
    title: "B.Tech — Artificial Intelligence & Data Science",
    subtitle: "Peri Institute of Technology",
    details: "Foundational education in algorithms, computational statistics, linear algebra, artificial intelligence paradigms, and engineering fundamentals.",
    badge: "Academic Foundation",
    type: "education"
  },
  {
    id: "journey-2",
    title: "Full-Stack Development",
    subtitle: "Python · Django · React · APIs",
    details: "Architecting end-to-end full stack web platforms, crafting RESTful APIs, implementing robust authentication, relational database modeling, and building dynamic user interfaces.",
    badge: "Core Engineering",
    type: "tech"
  },
  {
    id: "journey-3",
    title: "AI Engineering",
    subtitle: "Machine Learning · LLM APIs · RAG · AI Agents",
    details: "Diving deep into modern AI applications: implementing retrieval-augmented generation (RAG), autonomous AI agent workflows, prompt orchestration, and intelligent software integration.",
    badge: "Advanced Specialization",
    type: "ai"
  }
];
