import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    category: "AI agents and LLM workflows",
    core: true,
    tasks: "Build multi-turn agent workflows, connect models to tools, and trace and evaluate execution.",
    skills: ["LangGraph", "LangChain", "AutoGen", "MCP", "A2A", "LangSmith", "Langfuse", "Galileo"],
  },
  {
    category: "Retrieval and knowledge systems",
    core: true,
    tasks: "Build document question-answering pipelines with vector search, metadata lookup, and knowledge graph context.",
    skills: ["RAG", "FAISS", "Chroma", "Neo4j", "PostgreSQL"],
  },
  {
    category: "Backend and APIs",
    core: true,
    tasks: "Develop services for AI workflows with schema validation and secure access controls.",
    skills: ["Python", "FastAPI", "Node.js", "Pydantic", "REST APIs", "OAuth", "IAM"],
  },
  {
    category: "Transformers and fine-tuning",
    tasks: "Run supervised instruction fine-tuning with parameter-efficient adapters and compare model outputs on held-out prompts.",
    skills: ["Transformers", "PyTorch", "Gemma 3 1B", "SFT", "LoRA", "PEFT", "LLM evaluation"],
  },
  {
    category: "Cloud and delivery",
    tasks: "Provision, containerize, and deploy AI services through automated delivery workflows.",
    skills: ["AWS", "Terraform", "Docker", "Kubernetes", "CI/CD"],
  },
  {
    category: "Applied machine learning",
    tasks: "Prepare features, handle class imbalance, and benchmark supervised models.",
    skills: ["Scikit-learn", "TensorFlow", "PCA", "SMOTEENN", "SQL"],
  },
];
