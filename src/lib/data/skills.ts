import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    category: "AI agents and LLM workflows",
    core: true,
    tasks: "Build multi-turn agents, manage conversation state, and connect models to tools and other agents.",
    skills: ["LangGraph", "LangChain", "MCP", "A2A", "Prompt engineering"],
  },
  {
    category: "Retrieval and document processing",
    core: true,
    tasks: "Extract information from documents, build retrieval pipelines, and validate outputs against supporting evidence.",
    skills: ["RAG", "FAISS", "Qdrant", "Semantic search"],
  },
  {
    category: "Backend and APIs",
    core: true,
    tasks: "Build REST APIs and backend services for AI workflows, including request validation and service integration.",
    skills: ["Python", "FastAPI", "Pydantic", "REST APIs", "Microservices"],
  },
  {
    category: "Applied machine learning",
    tasks: "Prepare datasets, handle class imbalance, and train and evaluate models for classification and computer vision.",
    skills: ["Scikit-learn", "TensorFlow", "OpenCV", "SQL"],
  },
  {
    category: "Cloud and delivery",
    tasks: "Deploy AI services on AWS and work with version control and CI/CD for application delivery.",
    skills: ["AWS", "Git", "CI/CD", "MLOps", "LLMOps"],
  },
];
