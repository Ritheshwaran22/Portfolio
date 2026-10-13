// Configuration for Future Personal Profile Image
// Leave empty string ("") until ready to provide an image path such as "/profile.png"
export const PROFILE_IMAGE = "";

// Social Links Configuration
export const SOCIAL_LINKS = {
  github: "",
  linkedin: "",
  email: "ritheshwaran22@gmail.com"
};

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  category: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: string[];
}

export interface JourneyItem {
  id: string;
  title: string;
  subtitle: string;
  details: string;
  badge: string;
  type: 'education' | 'tech' | 'ai';
}

export const PRIMARY_AI_TITLES = [
  "AI Engineer",
  "Machine Learning Engineer",
  "Generative AI Developer",
  "LLM Application Developer",
  "AI Agent Developer"
];

export const SECONDARY_DEV_TITLES = [
  "Full-Stack Enthusiast",
  "Python Developer",
  "Backend Developer",
  "Full-Stack Developer"
];

export const PERSONAL_INFO = {
  name: "Ritheshwaran M.",
  badge: "AI & MACHINE LEARNING",
  mainTitle: "AI & MACHINE LEARNING",
  supportingHeadline: "Building Intelligent Solutions.",
  heroDescription: "Exploring machine learning and modern AI to build intelligent applications that solve practical problems.",
  status: "Open to opportunities",
  location: "India",
  aboutText: "I'm an Artificial Intelligence and Data Science student interested in machine learning and building practical AI applications. I enjoy learning by developing projects and exploring how intelligent systems can solve real-world problems.",
  infoCards: [
    {
      title: "Education",
      primary: "B.Tech — Artificial Intelligence and Data Science",
      secondary: "Peri Institute of Technology",
      icon: "GraduationCap"
    },
    {
      title: "Specialization",
      primary: "AI & Machine Learning Focus",
      secondary: "Intelligent systems & practical problem solving",
      icon: "BrainCircuit"
    },
    {
      title: "Learning & Practice",
      primary: "Hands-on Project Development",
      secondary: "Building real applications with Python & AI",
      icon: "Target"
    }
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "AI / ML",
    iconName: "BrainCircuit",
    skills: ["Machine Learning", "AI Applications", "LLM APIs", "RAG", "AI Agents"]
  },
  {
    title: "Programming",
    iconName: "Code2",
    skills: ["Python", "JavaScript", "TypeScript"]
  },
  {
    title: "Backend",
    iconName: "Server",
    skills: ["Django", "Django REST Framework", "FastAPI"]
  },
  {
    title: "Frontend",
    iconName: "Layout",
    skills: ["HTML", "CSS", "React", "Tailwind CSS"]
  },
  {
    title: "Database",
    iconName: "Database",
    skills: ["MySQL", "PostgreSQL"]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "neural-hallucination-mirror",
    number: "01",
    title: "Neural Hallucination Mirror",
    description: "An application for examining AI-generated responses and identifying potential hallucinations and inconsistencies.",
    technologies: ["Python", "AI / NLP", "LLMs"],
    category: "AI & Machine Learning"
  },
  {
    id: "adaptive-quiz-generator",
    number: "02",
    title: "Adaptive Quiz Generator",
    description: "A quiz application that uses machine-learning concepts to adapt the learning experience based on user performance.",
    technologies: ["Python", "FastAPI", "React", "PostgreSQL", "Machine Learning"],
    category: "Machine Learning"
  },
  {
    id: "resume-agent",
    number: "03",
    title: "Resume Agent",
    description: "An AI-assisted application for working with resumes through a web interface.",
    technologies: ["Django", "Django REST Framework", "React", "JWT", "AI"],
    category: "AI Application"
  },
  {
    id: "smart-file-organiser",
    number: "04",
    title: "Smart File Organiser",
    description: "A Python and Django application that organizes files according to file types and supported organization rules.",
    technologies: ["Python", "Django", "pathlib", "shutil"],
    category: "Python & Backend"
  }
];

export const JOURNEY: JourneyItem[] = [
  {
    id: "journey-1",
    title: "Education",
    subtitle: "B.Tech — Artificial Intelligence and Data Science",
    details: "Peri Institute of Technology. Coursework and foundational study in machine learning principles, algorithms, computational mathematics, and computer science foundations.",
    badge: "Academic Background",
    type: "education"
  },
  {
    id: "journey-2",
    title: "Development Experience Through Projects",
    subtitle: "Python · Django · FastAPI · React · APIs",
    details: "Building practical web projects, developing REST APIs, handling data persistence, and connecting backend logic to interactive user interfaces.",
    badge: "Software Foundations",
    type: "tech"
  },
  {
    id: "journey-3",
    title: "AI and Machine Learning Focus",
    subtitle: "Machine Learning · LLM APIs · RAG · AI Agents",
    details: "Developing AI-assisted tools, experimenting with retrieval-augmented generation (RAG), integrating LLM APIs, and exploring intelligent decision-making systems.",
    badge: "Primary Focus",
    type: "ai"
  }
];
