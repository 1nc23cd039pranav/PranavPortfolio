export type SkillGroupId =
  | "ai-ml"
  | "gen-ai"
  | "programming"
  | "backend"
  | "data-bi"
  | "cloud-devops"
  | "tools";

export interface SkillGroup {
  id: SkillGroupId;
  label: string;
  short: string;
  icon: string;
  description: string;
  accent: string;
  skills: string[];
  relatedProjects: string[];
}

export interface Skill {
  name: string;
  group: SkillGroupId;
}

export const skillGroups: SkillGroup[] = [
  {
    id: "ai-ml",
    label: "AI / Machine Learning",
    short: "AI / ML",
    icon: "/images/icons/ai-ml.jpg",
    description:
      "Model development with an emphasis on classical ML, deep learning and computer vision, and on evaluating models honestly on small datasets.",
    accent: "#2ee6d6",
    skills: ["Machine Learning", "Deep Learning", "Scikit-learn", "PyTorch", "NLP", "Computer Vision (YOLOv8)"],
    relatedProjects: ["pothole-detection"],
  },
  {
    id: "gen-ai",
    label: "Generative AI",
    short: "Gen AI",
    icon: "/images/icons/gen-ai.jpg",
    description:
      "Retrieval-augmented generation: document ingestion, chunking, embeddings, vector retrieval and grounded answer generation with LangChain.",
    accent: "#7c9cff",
    skills: ["LangChain", "RAG", "Embeddings", "Gemini API"],
    relatedProjects: ["knowledge-assistant"],
  },
  {
    id: "programming",
    label: "Programming & Data",
    short: "Programming",
    icon: "/images/icons/programming.jpg",
    description:
      "Python and C++ fundamentals, plus the data stack used for analysis, feature engineering and visualisation.",
    accent: "#2f7bff",
    skills: ["Python", "C++", "JavaScript", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    relatedProjects: ["pothole-detection", "tracebloom"],
  },
  {
    id: "backend",
    label: "Backend & APIs",
    short: "Backend",
    icon: "/images/icons/backend.jpg",
    description:
      "Shipping the service layer around a model: REST endpoints, authentication, persistence and real-time data.",
    accent: "#ffb86b",
    skills: ["Django", "FastAPI", "REST APIs", "Node.js / Express", "Flask", "Firebase", "JWT"],
    relatedProjects: ["pothole-detection", "knowledge-assistant", "tracebloom"],
  },
  {
    id: "data-bi",
    label: "Data & Business Intelligence",
    short: "Data & BI",
    icon: "/images/icons/data-bi.jpg",
    description:
      "Turning raw tables into decisions — analysis, dashboards and business-facing reporting.",
    accent: "#9b8cff",
    skills: ["Power BI", "Excel", "Business Intelligence", "MySQL", "MongoDB", "SQLite"],
    relatedProjects: ["tracebloom", "knowledge-assistant"],
  },
  {
    id: "cloud-devops",
    label: "Cloud & DevOps",
    short: "Cloud",
    icon: "/images/icons/cloud-devops.jpg",
    description:
      "Deploying and operating projects: containerised services, cloud storage and compute, and CI/CD pipelines.",
    accent: "#4fd1c5",
    skills: ["AWS S3", "AWS EC2", "AWS SageMaker", "Docker", "CI/CD", "GitHub Actions", "Vercel"],
    relatedProjects: ["tracebloom"],
  },
  {
    id: "tools",
    label: "Tools & Workflow",
    short: "Tools",
    icon: "/images/icons/tools.jpg",
    description:
      "Day-to-day engineering workflow: version control, notebooks, editors and practice platforms.",
    accent: "#8fa2bd",
    skills: ["Git", "GitHub", "Jupyter Notebook", "VS Code", "Kaggle"],
    relatedProjects: ["pothole-detection", "knowledge-assistant"],
  },
];
