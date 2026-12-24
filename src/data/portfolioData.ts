// Configuration for Personal Profile Image
// Leave empty string ("") until ready to provide an image path such as "/profile.png"
export const PROFILE_IMAGE = "";

// Resume PDF Configuration
// Place your actual resume PDF at "public/resume.pdf" and set this to "/resume.pdf".
export const RESUME_URL = "";

// Social Links Configuration
export const SOCIAL_LINKS = {
  github: "https://github.com/Ritheshwaran22",
  linkedin: "https://www.linkedin.com/in/ritheshwaran/?isSelfProfile=true",
  email: "ritheshwaran22@gmail.com"
};

export interface ArchitectureNode {
  id: string;
  label: string;
  role: string;
  tech?: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  problemSolved: string;
  technologies: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  visualType: 'agentcore' | 'contextflow' | 'evalops' | 'cariesguard' | 'foodflow';
  imageAlt: string;
  architecture: ArchitectureNode[];
  detailedInfo: {
    overview: string;
    problemStatement: string;
    solution: string;
    howItWorks: string[];
    implementationDetails: string[];
    testingAndVerification: string[];
    scopeNotes?: string[];
  };
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: string[];
}

export interface EngineeringHighlight {
  id: string;
  title: string;
  summary: string;
  evidence: string;
  projectId: string;
  projectLabel: string;
  iconName: string;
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
  eyebrow: "AI ENGINEERING & LLM SYSTEMS",
  headline: "AI Engineer | LLM Application Developer",
  subheading: "Building reliable AI-powered applications and LLM-based systems.",
  heroDescription:
    "I design and build practical AI applications, LangGraph agent workflows, RAG context-optimization services, and Python backend systems with clear validation and testing.",
  status: "Open to AI/ML Opportunities",
  location: "India",
  aboutHeading: "About Me",
  aboutDescription:
    "I am an Artificial Intelligence and Data Science student with a Diploma in Computer Science and Engineering and an ongoing B.Tech in AI & Data Science at Peri Institute of Technology. My work focuses on AI engineering and LLM application development—building structured agent workflows, context-optimization pipelines, LLM evaluation tooling, and Python backend services backed by relational databases and automated tests.",
  aboutSecondary:
    "I prioritize predictable system behaviour over hype: enforcing deterministic policy checks, validating inputs and outputs, keeping architectures inspectable, and verifying applications with real tests.",
  infoCards: [
    {
      title: "Education",
      primary: "B.Tech — Artificial Intelligence & Data Science",
      secondary: "Peri Institute of Technology · Diploma in Computer Science & Engineering",
      icon: "GraduationCap"
    },
    {
      title: "Focus",
      primary: "AI Engineering & LLM Application Development",
      secondary: "Agent workflows, context management, deterministic evaluation, and ML apps",
      icon: "BrainCircuit"
    },
    {
      title: "Backend & Reliability",
      primary: "Python Services & Tested Systems",
      secondary: "FastAPI, Django, PostgreSQL, SQLite, Pytest, and policy-enforced logic",
      icon: "Target"
    }
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    iconName: "Code2",
    skills: ["Python", "Java", "C++", "SQL", "JavaScript"]
  },
  {
    title: "AI & Machine Learning",
    iconName: "Sparkles",
    skills: ["Machine Learning", "NLP", "Sentence Transformers", "Cross-Encoders", "Scikit-learn"]
  },
  {
    title: "LLM Application Development",
    iconName: "BrainCircuit",
    skills: ["LangGraph", "Prompt Engineering", "Context Management", "LLM Evaluation", "Agent Workflows"]
  },
  {
    title: "Backend Development",
    iconName: "Server",
    skills: ["FastAPI", "Django", "REST API concepts"]
  },
  {
    title: "Databases",
    iconName: "Database",
    skills: ["PostgreSQL", "SQLite", "Database Management"]
  },
  {
    title: "Development Tools",
    iconName: "Terminal",
    skills: ["Git", "GitHub", "Docker", "Vercel"]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "agentcore",
    number: "01",
    title: "AgentCore — A Policy-Enforced Customer Operations Agent",
    shortTitle: "AgentCore",
    category: "AI Engineering · Agent Workflows",
    description:
      "An AI-powered customer operations application that handles refund requests, subscription cancellations, and reviewer approvals through a structured workflow.",
    problemSolved:
      "Prevents unrestricted LLM agents from making unauthorized refunds or cancellations by enforcing deterministic policy checks and human reviewer approval before database changes.",
    technologies: ["Python", "LangGraph", "FastAPI", "PostgreSQL", "REST API"],
    highlights: [
      "Multi-step LangGraph workflow for structured customer operations",
      "Policy enforcement with refund limits and return-window validation",
      "Human reviewer approval queue for higher-risk requests"
    ],
    featured: true,
    visualType: "agentcore",
    imageAlt: "AgentCore policy-enforced customer operations agent workflow preview",
    architecture: [
      {
        id: "frontend",
        label: "Frontend",
        role: "Submits customer refund and cancellation requests, and displays status and reviewer approval actions.",
        tech: "Web UI"
      },
      {
        id: "fastapi",
        label: "FastAPI Backend",
        role: "Authenticates requests with secure session handling, validates payloads at the application level, and invokes the workflow.",
        tech: "FastAPI · Python"
      },
      {
        id: "langgraph",
        label: "LangGraph Workflow",
        role: "Orchestrates multi-step state transitions for request triage, context lookup, policy checks, and routing.",
        tech: "LangGraph"
      },
      {
        id: "policy",
        label: "Policy Validation",
        role: "Deterministically checks refund amount limits, return-window eligibility, and escalation thresholds outside the LLM.",
        tech: "Rule Engine"
      },
      {
        id: "approval",
        label: "Approval Process",
        role: "Routes higher-risk or policy-exception requests to a human reviewer before any resolution is finalized.",
        tech: "Human-in-the-Loop"
      },
      {
        id: "postgres",
        label: "PostgreSQL",
        role: "Persists customer requests, workflow state, policy outcomes, session records, and reviewer decisions.",
        tech: "PostgreSQL"
      }
    ],
    detailedInfo: {
      overview:
        "AgentCore is a simulated customer operations application designed to demonstrate how AI agent workflows can safely handle sensitive actions like refund requests and subscription cancellations. It does not process real payments.",
      problemStatement:
        "Directly connecting an LLM to customer operations introduces serious risk: probabilistic model outputs can approve invalid refunds, ignore return-window deadlines, or bypass review policies.",
      solution:
        "AgentCore wraps customer-operations orchestration inside a structured LangGraph state machine backed by FastAPI and PostgreSQL. Deterministic policy rules validate every request, and higher-risk requests are gated behind human reviewer approval.",
      howItWorks: [
        "A user submits a refund or subscription cancellation request through the frontend.",
        "The FastAPI backend validates the session and request schema before starting the workflow.",
        "The multi-step LangGraph workflow classifies the request and gathers order context.",
        "Policy validation verifies refund limits and return-window eligibility deterministically.",
        "Low-risk eligible cases proceed through the workflow; higher-risk requests pause for human reviewer approval.",
        "All request records, decisions, and state transitions are persisted in PostgreSQL."
      ],
      implementationDetails: [
        "Multi-step LangGraph workflow separating reasoning from deterministic policy enforcement.",
        "Refund-limit and return-window checks executed in application code so business rules cannot be bypassed via prompts.",
        "Dedicated human reviewer approval path for higher-risk or out-of-policy requests.",
        "Secure session handling and application-level input validation in FastAPI.",
        "PostgreSQL persistence for auditable request lifecycle tracking."
      ],
      testingAndVerification: [
        "Simulated customer-operations scenarios verifying policy enforcement, return-window boundaries, and approval routing.",
        "Application-level request and session validation verified across FastAPI endpoints."
      ],
      scopeNotes: [
        "Simulated customer operations application — it does not connect to payment gateways or process real money.",
        "GitHub repository and live deployment URLs are not yet published on this portfolio."
      ]
    }
  },
  {
    id: "contextflow",
    number: "02",
    title: "ContextFlow",
    shortTitle: "ContextFlow",
    category: "AI Engineering · Context Management",
    description:
      "A context management system designed to improve the relevance and organization of information supplied to LLM applications.",
    problemSolved:
      "Reduces noisy, irrelevant chunks and mitigates the Lost-in-the-Middle problem so LLMs receive focused, token-budget-aware context.",
    technologies: ["Python", "FastAPI", "Sentence Transformers", "Cross-Encoder", "Context Management", "Pytest", "Ruff"],
    highlights: [
      "Sentence Transformers & Cross-Encoder relevance scoring",
      "Token-budget-aware context selection and pruning",
      "Context ordering addressing Lost-in-the-Middle degradation"
    ],
    githubUrl: "https://github.com/Ritheshwaran22/ContextFlow",
    visualType: "contextflow",
    imageAlt: "ContextFlow context optimization and Cross-Encoder reranking pipeline preview",
    architecture: [
      {
        id: "input",
        label: "Input",
        role: "Receives a user query, candidate context chunks, and token budget constraints via FastAPI.",
        tech: "FastAPI REST API"
      },
      {
        id: "embedding",
        label: "Embedding Generation",
        role: "Encodes the query and candidate passages into dense semantic vectors for initial relevance comparison.",
        tech: "Sentence Transformers"
      },
      {
        id: "scoring",
        label: "Relevance Scoring",
        role: "Runs pairwise Cross-Encoder scoring on query-chunk pairs for sharper precision than cosine similarity alone.",
        tech: "Cross-Encoder"
      },
      {
        id: "budget",
        label: "Token Budget Selection",
        role: "Prunes low-signal passages and selects high-value context that fits inside the target token budget.",
        tech: "Budget Selector"
      },
      {
        id: "output",
        label: "Optimized Context",
        role: "Orders selected chunks deliberately to reduce Lost-in-the-Middle dilution before LLM generation.",
        tech: "Ordered Output"
      }
    ],
    detailedInfo: {
      overview:
        "ContextFlow sits between retrieval and generation in LLM/RAG pipelines. It scores, filters, selects within a token budget, and orders context chunks so the language model sees the most useful facts first.",
      problemStatement:
        "Raw vector retrieval often pulls in redundant or tangential text. Stuffing too many chunks into a prompt wastes tokens and triggers the Lost-in-the-Middle effect, where LLMs miss relevant facts buried in the middle of long context windows.",
      solution:
        "ContextFlow combines semantic relevance scoring (Sentence Transformers) with pairwise Cross-Encoder reranking, token-budget-aware selection, and deliberate context ordering exposed through a FastAPI service.",
      howItWorks: [
        "Accepts the user query, candidate text chunks, and optional token budget parameters over a REST endpoint.",
        "Computes semantic relevance with Sentence Transformers.",
        "Scores (query, chunk) pairs jointly using a Cross-Encoder for higher-precision ranking.",
        "Prunes low-relevance chunks and enforces the configured token budget.",
        "Orders retained chunks with Lost-in-the-Middle considerations and returns optimized context."
      ],
      implementationDetails: [
        "Cross-Encoder pairwise attention evaluates query and passage together instead of independent vectors.",
        "Token-budget-aware selection trims context deterministically before calling downstream LLMs.",
        "FastAPI architecture with typed request/response validation for integration into existing RAG pipelines.",
        "Automated testing with Pytest and linting/code quality checks with Ruff."
      ],
      testingAndVerification: [
        "Automated test suite built with Pytest.",
        "Static linting and formatting checks configured with Ruff."
      ],
      scopeNotes: [
        "Designed as a modular context-optimization service; no unverified benchmark percentages are claimed here."
      ]
    }
  },
  {
    id: "evalops",
    number: "03",
    title: "EvalOps",
    shortTitle: "EvalOps",
    category: "AI Engineering · LLM Evaluation",
    description:
      "An evaluation platform for testing the reliability and quality of LLM-powered applications.",
    problemSolved:
      "Catches prompt drift, output regressions, and response-quality issues automatically before deploying LLM changes.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "Docker", "Pytest", "GitHub Actions"],
    highlights: [
      "Deterministic LLM evaluation & hallucination/quality checks",
      "Evaluation benchmarks and baseline regression testing",
      "Automated testing workflows using GitHub Actions"
    ],
    githubUrl: "https://github.com/Ritheshwaran22/EvalOps",
    visualType: "evalops",
    imageAlt: "EvalOps deterministic LLM evaluation and regression testing preview",
    architecture: [
      {
        id: "cases",
        label: "Test Cases",
        role: "Structured evaluation datasets and expected assertions covering target LLM application behaviour.",
        tech: "Datasets"
      },
      {
        id: "engine",
        label: "Evaluation Engine",
        role: "Executes deterministic assertions, schema/content validation, and response-quality checks.",
        tech: "FastAPI · Python"
      },
      {
        id: "metrics",
        label: "Metrics & Results",
        role: "Records pass/fail outcomes, benchmark comparisons, and per-run metadata in PostgreSQL.",
        tech: "PostgreSQL"
      },
      {
        id: "regression",
        label: "Regression Checks",
        role: "Compares new runs against baselines and gates releases in automated CI workflows.",
        tech: "GitHub Actions"
      }
    ],
    detailedInfo: {
      overview:
        "EvalOps provides repeatable evaluation and regression testing for LLM-powered applications using deterministic assertions, benchmarks, and CI workflows without relying solely on LLM-as-a-judge calls.",
      problemStatement:
        "Small changes to prompts, models, or retrieval pipelines can silently break formatting, introduce unsupported claims, or degrade response quality.",
      solution:
        "EvalOps runs structured test cases through a deterministic evaluation engine, records results against baselines, and integrates regression checks directly into GitHub Actions.",
      howItWorks: [
        "Define structured test cases and expected deterministic assertions for an LLM feature.",
        "Run the evaluation engine to validate outputs for required content, format, and quality checks.",
        "Store benchmark outcomes and run histories in PostgreSQL.",
        "Compare runs against approved baselines to detect regressions automatically via GitHub Actions."
      ],
      implementationDetails: [
        "Deterministic checks (exact/substring match, required JSON fields, schema validation) run reproducibly without external judge APIs.",
        "Baseline comparison classifies evaluation outcomes to catch regressions early.",
        "Containerized setup with Docker and automated test execution with Pytest and GitHub Actions."
      ],
      testingAndVerification: [
        "Automated test suites executed with Pytest.",
        "Continuous integration and regression validation workflows configured with GitHub Actions."
      ],
      scopeNotes: [
        "Only verified capabilities are listed — no fabricated accuracy percentages or speedup metrics are displayed."
      ]
    }
  },
  {
    id: "cariesguard-ai",
    number: "04",
    title: "CariesGuard AI",
    shortTitle: "CariesGuard AI",
    category: "Machine Learning · Healthcare Data",
    description:
      "A machine learning application that uses health-related dataset features to estimate dental caries risk.",
    problemSolved:
      "Turns structured NHANES 2017–18 health survey features into an accessible, interpretable risk-estimation workflow through Streamlit.",
    technologies: ["Python", "Scikit-learn", "Logistic Regression", "Streamlit", "NHANES 2017–18"],
    highlights: [
      "Trained on the public NHANES 2017–18 dataset",
      "Interpretable Logistic Regression with L2 regularization",
      "Interactive Streamlit interface for risk-estimation results"
    ],
    visualType: "cariesguard",
    imageAlt: "CariesGuard AI dental caries risk estimation workflow preview",
    architecture: [
      {
        id: "dataset",
        label: "Dataset",
        role: "Uses structured health-related survey and clinical indicators from the NHANES 2017–18 dataset.",
        tech: "NHANES 2017–18"
      },
      {
        id: "preprocessing",
        label: "Preprocessing",
        role: "Cleans records, handles feature preparation, and structures model input columns consistently.",
        tech: "Python"
      },
      {
        id: "model",
        label: "Logistic Regression",
        role: "Applies Logistic Regression with L2 regularization for interpretable, regularized binary risk estimation.",
        tech: "Scikit-learn"
      },
      {
        id: "prediction",
        label: "Prediction",
        role: "Computes estimated dental caries risk from the entered health-related feature values.",
        tech: "Inference"
      },
      {
        id: "results",
        label: "Results",
        role: "Presents the estimated risk output clearly inside an interactive Streamlit web interface.",
        tech: "Streamlit"
      }
    ],
    detailedInfo: {
      overview:
        "CariesGuard AI is a machine learning application exploring dental caries risk estimation from structured health-related features in the NHANES 2017–18 dataset using regularized Logistic Regression.",
      problemStatement:
        "Exploring population health risk patterns from raw survey data requires clean preprocessing, an interpretable model, and an interface that non-technical users can actually inspect.",
      solution:
        "The project builds a reproducible Scikit-learn pipeline using Logistic Regression with L2 regularization and wraps prediction outputs in a clean Streamlit interface.",
      howItWorks: [
        "Loads and prepares selected health-related features from the NHANES 2017–18 dataset.",
        "Preprocesses inputs so inference features match the training schema.",
        "Runs the L2-regularized Logistic Regression model to estimate caries risk.",
        "Displays the prediction result clearly inside the Streamlit interface with appropriate non-clinical disclaimer."
      ],
      implementationDetails: [
        "Uses Logistic Regression with L2 regularization to reduce overfitting and maintain interpretable coefficients.",
        "Clean separation between preprocessing/model inference and the Streamlit presentation layer."
      ],
      testingAndVerification: [
        "End-to-end input-to-prediction flow verified through the Streamlit results interface."
      ],
      scopeNotes: [
        "Educational risk-estimation project only — it is NOT a clinical diagnostic tool and does not replace professional dental evaluation.",
        "Unsupported accuracy or ROC-AUC numbers are intentionally omitted.",
        "GitHub repository and live deployment URLs are not yet published on this portfolio."
      ]
    }
  },
  {
    id: "foodflow",
    number: "05",
    title: "Food Flow",
    shortTitle: "Food Flow",
    category: "Backend & Full-Stack · Django",
    description:
      "A Django-based food pre-order and pickup management application that allows customers to place orders and select convenient pickup slots.",
    problemSolved:
      "Reduces counter wait times and simplifies queue management with advance ordering, pickup time-slot selection, and mobile-number order lookup.",
    technologies: ["Python", "Django", "SQLite / PostgreSQL", "Cashfree", "REST API concepts"],
    highlights: [
      "Food pre-order and pickup time-slot management",
      "Mobile-number-based order lookup for quick verification",
      "Payment integration using Cashfree where configured"
    ],
    githubUrl: "https://github.com/Ritheshwaran22/Stuff-and-Puff",
    visualType: "foodflow",
    imageAlt: "Food Flow Django pre-order and pickup slot management preview",
    architecture: [
      {
        id: "order",
        label: "Customer Order",
        role: "Customers browse menu items, select quantities, and submit pre-order details.",
        tech: "Django Views"
      },
      {
        id: "management",
        label: "Order Management",
        role: "Validates order items, persists records, and tracks preparation status in Django.",
        tech: "Django Models"
      },
      {
        id: "slots",
        label: "Pickup Slot Selection",
        role: "Assigns orders to convenient pickup time slots to smooth kitchen throughput.",
        tech: "Slot Logic"
      },
      {
        id: "payment",
        label: "Payment",
        role: "Supports Cashfree payment gateway integration where environment credentials are configured.",
        tech: "Cashfree"
      },
      {
        id: "lookup",
        label: "Order Lookup",
        role: "Allows customers to retrieve order status quickly using their mobile number.",
        tech: "Mobile Lookup"
      }
    ],
    detailedInfo: {
      overview:
        "Food Flow is a Django-based food pre-order and pickup management application designed to streamline ordering, schedule pickup slots, and let customers check their order status with their mobile number.",
      problemStatement:
        "Walk-up food counters often face rush-hour bottlenecks when customers place, wait for, and track orders manually.",
      solution:
        "Food Flow lets customers place pre-orders ahead of time, choose a pickup time slot, complete payment via Cashfree where configured, and look up their order by mobile number.",
      howItWorks: [
        "A customer selects food items and places a pre-order through the Django application.",
        "The backend stores the order and validates the selected pickup time slot.",
        "Where configured, payment handling proceeds through Cashfree.",
        "Customers can check their order details and status anytime using their mobile number."
      ],
      implementationDetails: [
        "Built around Django models, views, and structured order/pickup-slot workflows.",
        "Mobile-number-based order lookup avoids forcing a full account sign-up flow for quick pickup checks.",
        "Cashfree payment integration wired conditionally for configured environments."
      ],
      testingAndVerification: [
        "End-to-end ordering, pickup-slot selection, and mobile-number lookup workflows structured and verified in the Django application."
      ],
      scopeNotes: [
        "Portfolio display name is Food Flow (underlying GitHub repository: Stuff-and-Puff).",
        "Payment processing requires valid Cashfree gateway credentials to run live transactions."
      ]
    }
  }
];

export const ENGINEERING_HIGHLIGHTS: EngineeringHighlight[] = [
  {
    id: "system-architecture",
    title: "System Architecture",
    summary: "End-to-end modular design separating frontend UI, API layers, orchestration graphs, policy rules, and relational storage.",
    evidence: "Interactive architecture flows across all 5 selected projects",
    projectId: "agentcore",
    projectLabel: "AgentCore",
    iconName: "Layers"
  },
  {
    id: "api-development",
    title: "API Development",
    summary: "Structured REST APIs with request/response validation, session handling, rate limiting, and SSE streaming.",
    evidence: "FastAPI backends in AgentCore, ContextFlow, EvalOps & this portfolio API",
    projectId: "contextflow",
    projectLabel: "ContextFlow",
    iconName: "Server"
  },
  {
    id: "database-integration",
    title: "Database Integration",
    summary: "Relational schema design and persistence for requests, workflow states, evaluation runs, and customer orders.",
    evidence: "PostgreSQL in AgentCore & EvalOps · Django ORM in Food Flow",
    projectId: "foodflow",
    projectLabel: "Food Flow",
    iconName: "Database"
  },
  {
    id: "ai-workflow-design",
    title: "AI Workflow Design",
    summary: "Controlled multi-step agent pipelines combining LangGraph state machines, policy rules, and human approval gates.",
    evidence: "LangGraph workflow with policy validation & human reviewer queue",
    projectId: "agentcore",
    projectLabel: "AgentCore",
    iconName: "GitBranch"
  },
  {
    id: "llm-evaluation",
    title: "LLM Evaluation",
    summary: "Deterministic assertions, benchmark runs, hallucination/quality checks, and baseline regression gating.",
    evidence: "EvalOps evaluation engine + GitHub Actions CI workflows",
    projectId: "evalops",
    projectLabel: "EvalOps",
    iconName: "ShieldCheck"
  },
  {
    id: "automated-testing",
    title: "Automated Testing",
    summary: "Repeatable test suites and linting keeping APIs, RAG retrieval, and ML services reliable across updates.",
    evidence: "37 passing Pytest tests in this portfolio backend · Pytest & Ruff in ContextFlow",
    projectId: "evalops",
    projectLabel: "EvalOps",
    iconName: "CheckCircle2"
  }
];

export const JOURNEY: JourneyItem[] = [
  {
    id: "journey-1",
    number: "01",
    title: "Diploma in Computer Science & Engineering",
    subtitle: "Foundational Computing & Programming",
    details:
      "Built core foundations in programming, databases, software fundamentals, and problem-solving through the Diploma in Computer Science and Engineering.",
    badge: "01 — Foundation",
    type: "education"
  },
  {
    id: "journey-2",
    number: "02",
    title: "B.Tech in Artificial Intelligence & Data Science",
    subtitle: "Peri Institute of Technology",
    details:
      "Continuing undergraduate study focused on machine learning, natural language processing, data science, algorithms, and applied AI engineering.",
    badge: "02 — Degree",
    type: "education"
  },
  {
    id: "journey-3",
    number: "03",
    title: "Core Backend & ML Milestones",
    subtitle: "Python · FastAPI · Django · Scikit-learn · SQL",
    details:
      "Progressed from classical ML and web applications into structured backend systems, building CariesGuard AI (NHANES 2017–18, Logistic Regression with L2 regularization) and Food Flow (Django pre-order & pickup slot management).",
    badge: "03 — Engineering",
    type: "tech"
  },
  {
    id: "journey-4",
    number: "04",
    title: "LLM Systems & Agent Engineering",
    subtitle: "AgentCore · ContextFlow · EvalOps",
    details:
      "Focused on reliable LLM application development: building AgentCore (policy-enforced LangGraph workflow), ContextFlow (Cross-Encoder context management), and EvalOps (deterministic LLM evaluation & CI).",
    badge: "04 — AI Systems",
    type: "ai"
  }
];
