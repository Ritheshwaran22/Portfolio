// Configuration for Personal Profile Image
// Leave empty string ("") until ready to provide an image path such as "/profile.png"
export const PROFILE_IMAGE = "";

// Social Links Configuration
export const SOCIAL_LINKS = {
  github: "https://github.com/Ritheshwaran22",
  linkedin: "https://www.linkedin.com/in/ritheshwaran/?isSelfProfile=true",
  email: "ritheshwaran22@gmail.com"
};

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  visualType:
    | 'evalops'
    | 'contextflow'
    | 'resume-agent'
    | 'hallucination-mirror'
    | 'sentiment-classifier'
    | 'stock-prediction'
    | 'foodflow'
    | 'file-organiser';
  imageAlt: string;
  detailedInfo: {
    overview: string;
    verifiedCapabilities: string[];
    scopeNotes?: string[];
  };
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: string[];
}

export interface JourneyItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  details: string;
  badge: string;
  type: 'education' | 'ai' | 'tech';
}

export const PERSONAL_INFO = {
  name: "Ritheshwaran M.",
  role: "AI Engineer | LLM Application Developer",
  eyebrow: "AI ENGINEERING & APPLICATION DEVELOPMENT",
  headline: "AI Engineer | LLM Application Developer",
  subheading: "Building Practical AI Applications.",
  heroDescription: "I build AI-powered applications using Python, LLM APIs, RAG, and backend technologies to solve practical problems.",
  status: "Open to Opportunities",
  location: "India",
  aboutHeading: "About Me",
  aboutDescription: "I'm an Artificial Intelligence and Data Science student focused on AI engineering and application development. I enjoy building practical projects using Python, backend frameworks, and LLM technologies while exploring RAG systems, AI agents, and machine learning applications.",
  infoCards: [
    {
      title: "Education",
      primary: "B.Tech — Artificial Intelligence and Data Science",
      secondary: "Peri Institute of Technology",
      icon: "GraduationCap"
    },
    {
      title: "Focus",
      primary: "AI Engineering & LLM Application Development",
      secondary: "Building practical LLM tools, RAG pipelines, and agentic workflows",
      icon: "BrainCircuit"
    },
    {
      title: "Approach",
      primary: "Hands-on Development & Experimentation",
      secondary: "Learning through experimentation and building working applications.",
      icon: "Target"
    }
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    iconName: "Code2",
    skills: [
      "Python",
      "SQL",
      "JavaScript"
    ]
  },
  {
    title: "AI & LLM Engineering",
    iconName: "BrainCircuit",
    skills: [
      "LLM APIs",
      "Retrieval-Augmented Generation (RAG)",
      "LLM Evaluation",
      "Deterministic Testing",
      "Prompt Drift Detection"
    ]
  },
  {
    title: "Machine Learning & NLP",
    iconName: "Sparkles",
    skills: [
      "PyTorch",
      "Scikit-learn",
      "Natural Language Processing (NLP)",
      "Text Classification",
      "TF-IDF",
      "Sentiment Analysis",
      "Model Evaluation",
      "Cross-Validation"
    ]
  },
  {
    title: "Backend Development",
    iconName: "Server",
    skills: [
      "Django",
      "Django REST Framework",
      "FastAPI",
      "Flask",
      "REST APIs",
      "JWT Authentication"
    ]
  },
  {
    title: "Computer Vision",
    iconName: "Eye",
    skills: [
      "OpenCV",
      "MediaPipe"
    ]
  },
  {
    title: "Data Processing",
    iconName: "BarChart3",
    skills: [
      "Pandas",
      "NumPy",
      "Matplotlib"
    ]
  },
  {
    title: "Databases",
    iconName: "Database",
    skills: [
      "PostgreSQL",
      "MySQL",
      "SQLite"
    ]
  },
  {
    title: "DevOps & Developer Tools",
    iconName: "Terminal",
    skills: [
      "Docker",
      "Git",
      "GitHub",
      "GitHub Actions",
      "CI/CD",
      "Pytest"
    ]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "evalops",
    number: "01",
    title: "EvalOps",
    category: "AI Engineering · LLM Evaluation",
    description: "An LLM evaluation platform that tests AI application outputs using deterministic assertions and release gates. It helps developers detect regressions, validate model behavior, and make evidence-based release decisions before deployment.",
    technologies: ["Python", "FastAPI", "Next.js", "PostgreSQL", "Docker", "CI/CD"],
    githubUrl: "https://github.com/Ritheshwaran22/EvalOps",
    featured: true,
    visualType: "evalops",
    imageAlt: "EvalOps LLM evaluation platform dashboard with deterministic assertions and release gates",
    detailedInfo: {
      overview: "Continuous LLM evaluation and regression testing framework that executes deterministic checks without requiring an external LLM API key. Enables automated release gating before deploying model changes.",
      verifiedCapabilities: [
        "Deterministic evaluators: exact match, case-insensitive substring checks, required JSON fields, JSON Schema validation",
        "Token budget estimates and latency threshold assertions",
        "Baseline regression comparisons with clear run classifications (regression, improvement, unchanged)",
        "Automated release gates with configurable pass rates and non-zero CI exit codes",
        "Workspace isolation with bcrypt password hashing and secure session tokens",
        "Automated test suites with pytest and GitHub Actions CI workflow"
      ]
    }
  },
  {
    id: "contextflow",
    number: "02",
    title: "ContextFlow",
    category: "AI Engineering · RAG Optimization",
    description: "ContextFlow is a context optimization system designed to improve Retrieval-Augmented Generation (RAG) pipelines. It identifies and removes less relevant context before sending information to a language model using semantic relevance scoring and Cross-Encoder-based reranking to prioritize useful information and address the lost-in-the-middle problem.",
    technologies: ["Python", "FastAPI", "Sentence Transformers", "Cross-Encoder", "RAG", "Pytest", "Ruff"],
    visualType: "contextflow",
    imageAlt: "ContextFlow RAG context optimization and Cross-Encoder reranking pipeline visual",
    detailedInfo: {
      overview: "A modular RAG context optimization service that filters noisy retrieved chunks and reranks high-value context before LLM generation, reducing prompt clutter and mitigating the lost-in-the-middle effect.",
      verifiedCapabilities: [
        "Semantic relevance-based context selection using Sentence Transformers",
        "Cross-Encoder pairwise query-context scoring and high-precision reranking",
        "Context pruning to remove low-signal chunks from existing RAG pipelines",
        "FastAPI REST API integration with typed request and response schemas",
        "Automated testing with Pytest and code quality checks with Ruff"
      ],
      scopeNotes: [
        "Repository link will be published once made publicly available."
      ]
    }
  },
  {
    id: "resume-agent",
    number: "03",
    title: "Resume Agent",
    category: "AI Application · Full-Stack Development",
    description: "An AI-assisted resume application that analyzes candidate resumes against target job descriptions using Google ADK and Gemini. It provides structured feedback, qualification-overlap analysis, and interview preparation questions through a web interface.",
    technologies: ["Django", "Django REST Framework", "React", "Google ADK", "Gemini API", "PyMuPDF", "Pydantic", "PostgreSQL"],
    githubUrl: "https://github.com/Ritheshwaran22/Resume-Agent",
    visualType: "resume-agent",
    imageAlt: "Resume Agent application workspace showing candidate document inspection and requirement overlap",
    detailedInfo: {
      overview: "Full-stack AI resume assistant that inspects candidate resumes against target job postings to deliver structured, evidence-based feedback without hallucinating qualifications.",
      verifiedCapabilities: [
        "Google ADK reasoning agent with dedicated tools for entity extraction and requirement overlap",
        "Strict anti-hallucination prompting: Never invents skills, experiences, or degrees not present in the resume",
        "PyMuPDF stream-based text extraction with document validation and size limits",
        "Pydantic schema validation guaranteeing type-safe structured JSON output",
        "Demonstrated vs. missing skills analysis with informational match indicator",
        "Categorized interview preparation questions and 4-week learning roadmap",
        "Per-user data isolation via Django REST Framework Simple JWT authentication"
      ]
    }
  },
  {
    id: "neural-hallucination-mirror",
    number: "04",
    title: "Neural Hallucination Mirror",
    category: "Computer Vision · Generative Studio",
    description: "An interactive, motion-responsive generative mirror that transforms real-time webcam video into evolving visual hallucinations using OpenCV, MediaPipe, optical flow advection, and neural person segmentation.",
    technologies: ["Python", "OpenCV", "MediaPipe", "Computer Vision"],
    githubUrl: "https://github.com/Ritheshwaran22/Neural-Hallucination-Mirror",
    visualType: "hallucination-mirror",
    imageAlt: "Neural Hallucination Mirror real-time generative vision studio visual",
    detailedInfo: {
      overview: "An interactive digital installation and creative vision studio that fuses dense optical flow, MediaPipe hand tracking, and CPU neural person segmentation to produce fluid visual hallucinations across five custom modes.",
      verifiedCapabilities: [
        "Dense optical flow advection combined with neural person segmentation for motion-reactive dynamics",
        "Real-time 21-point 3D hand landmark tracking and velocity-directed particle dynamics via MediaPipe",
        "Five curated generative visual modes: Liquid Ink, Cosmic Drift, Neural Glow, Motion Echo, and Mirror Tunnel",
        "Strictly bounded temporal feedback loops and adaptive facial exposure preservation"
      ]
    }
  },
  {
    id: "customer-review-sentiment-classifier",
    number: "05",
    title: "Customer Review Sentiment Classifier",
    category: "Machine Learning · Natural Language Processing",
    description: "A machine learning project that classifies customer reviews as positive or negative using text preprocessing, TF-IDF feature extraction, and supervised machine-learning models.",
    technologies: ["Python", "scikit-learn", "Pandas", "TF-IDF", "NLP"],
    visualType: "sentiment-classifier",
    imageAlt: "Customer Review Sentiment Classifier model evaluation metrics and classification pipeline",
    detailedInfo: {
      overview: "An end-to-end NLP pipeline for binary sentiment classification on customer review data, utilizing classical feature extraction and supervised learning algorithms.",
      verifiedCapabilities: [
        "Text preprocessing: tokenization, lowercasing, punctuation cleaning, and stopword removal",
        "Feature engineering via TF-IDF (Term Frequency-Inverse Document Frequency) vectorization",
        "Model training and benchmarking across Logistic Regression, Naive Bayes, and Linear SVM",
        "Evaluation using Accuracy, Precision, Recall, F1-Score, and Confusion Matrix metrics"
      ],
      scopeNotes: [
        "Repository is currently in active development and will be linked upon release."
      ]
    }
  },
  {
    id: "stock-market-price-prediction",
    number: "06",
    title: "Stock Market Price Prediction",
    category: "Machine Learning · Time Series Forecasting",
    description: "A machine learning project that analyzes historical stock market data and predicts stock price trends using a Bidirectional LSTM (BiLSTM) neural network. It processes historical financial data and visualizes predicted versus actual stock movements.",
    technologies: ["Python", "Streamlit", "TensorFlow / Keras", "BiLSTM", "Pandas", "NumPy", "Matplotlib", "yfinance"],
    visualType: "stock-prediction",
    imageAlt: "Stock Market Price Prediction BiLSTM time series forecast and Streamlit visualization visual",
    detailedInfo: {
      overview: "A time-series forecasting application that retrieves historical market prices via yfinance, trains a Bidirectional LSTM (BiLSTM) sequence model in TensorFlow/Keras, and compares actual versus predicted price movements inside an interactive Streamlit interface.",
      verifiedCapabilities: [
        "Historical stock data retrieval and OHLCV preprocessing using yfinance, Pandas, and NumPy",
        "Sequence window preparation for sequential stock price trend analysis",
        "Bidirectional LSTM (BiLSTM) neural network modeling with TensorFlow / Keras",
        "Actual versus predicted stock movement plotting using Matplotlib",
        "Interactive Streamlit interface for exploring tickers, trends, and model forecasts"
      ],
      scopeNotes: [
        "Designed for historical trend modeling and educational forecasting rather than live financial trading.",
        "Repository link will be published once made publicly available."
      ]
    }
  },
  {
    id: "foodflow",
    number: "07",
    title: "FoodFlow",
    category: "Full-Stack Development · Food Pre-Booking",
    description: "A food pre-booking and order management platform designed around a street-food business selling momos, waffles, and buns. The concept focuses on menu browsing, order customization, pickup scheduling, and reducing customer waiting time.",
    technologies: ["Python", "Django", "REST APIs", "PostgreSQL"],
    githubUrl: "https://github.com/Ritheshwaran22/Stuff-and-Puff",
    visualType: "foodflow",
    imageAlt: "FoodFlow street-food ordering and pickup pre-booking concept interface",
    detailedInfo: {
      overview: "FoodFlow is a food pre-booking platform designed for street-food operations to streamline customer orders, manage item options, and reduce on-site waiting times.",
      verifiedCapabilities: [
        "Interactive menu browsing with categories, item descriptions, and pricing",
        "Item customizations and add-on selections during the ordering flow",
        "Pickup-slot scheduling concept designed to balance kitchen capacity with preparation times",
        "Administrative dashboard architecture for inventory availability and menu controls"
      ],
      scopeNotes: [
        "Portfolio display name is FoodFlow (associated with the underlying business repository Stuff-and-Puff).",
        "Online payment gateway integration and live SMS tokens are planned architecture features."
      ]
    }
  },
  {
    id: "smart-file-organiser",
    number: "08",
    title: "Smart File Organiser",
    category: "Python · Automation",
    description: "A Python application that organizes files by identifying their types and moving them into appropriate folders according to predefined rules.",
    technologies: ["Python", "pathlib", "shutil"],
    githubUrl: "https://github.com/Ritheshwaran22/smart_file_organiser",
    visualType: "file-organiser",
    imageAlt: "Smart File Organiser directory structure categorization and automated sorting rules",
    detailedInfo: {
      overview: "A Python automation tool that scans directories, identifies file extensions, and sorts files into systematic folder hierarchies using standard library utilities.",
      verifiedCapabilities: [
        "Automatic extension identification across documents, media, archives, and code files",
        "Directory generation and batch file routing powered by Python's pathlib and shutil",
        "Conflict handling to avoid accidental file overwrites during organization",
        "Lightweight script execution with zero external runtime dependencies"
      ]
    }
  }
];

export const JOURNEY: JourneyItem[] = [
  {
    id: "journey-1",
    number: "01",
    title: "Education",
    subtitle: "B.Tech — Artificial Intelligence and Data Science",
    details: "Peri Institute of Technology. Coursework and foundational study in machine learning principles, algorithms, computational mathematics, and computer science fundamentals.",
    badge: "01 — Education",
    type: "education"
  },
  {
    id: "journey-2",
    number: "02",
    title: "AI Engineering",
    subtitle: "LLM APIs · RAG Systems · AI Agents · Deterministic Evaluation · ML",
    details: "Building AI applications and exploring LLM integrations, RAG systems, AI agents, machine learning, and LLM evaluation.",
    badge: "02 — AI Engineering",
    type: "ai"
  },
  {
    id: "journey-3",
    number: "03",
    title: "Software Development",
    subtitle: "Python · Django · FastAPI · React · REST APIs · PostgreSQL",
    details: "Building practical web applications, REST APIs, backend services, and database-driven systems using Python and modern web technologies.",
    badge: "03 — Software Development",
    type: "tech"
  }
];
