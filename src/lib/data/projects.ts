import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "ai-invoice-auditor",
    title: "AI Invoice Auditor",
    description:
      "Built a multi-agent document workflow for invoice extraction, schema validation, and evidence-backed review.",
    longDescription:
      "Combined document extraction, schema validation, and a FAISS-backed RAG pipeline to provide enterprise context during model execution. Provisioned AWS infrastructure with Terraform, containerized services with Docker, and added CI/CD for deployment. Traced execution with Langfuse and used Galileo output validation to identify edge cases for human review.",
    tags: ["LangGraph", "RAG", "FAISS", "Terraform", "Docker", "Langfuse", "Galileo"],
    impact: "Human review for flagged edge cases",
    featured: true,
    gradient: "from-lime-400/20 via-emerald-500/10 to-cyan-500/20",
  },
  {
    id: "graph-enhanced-rag",
    title: "Graph-Enhanced RAG",
    description:
      "Created a cross-document question-answering pipeline combining knowledge graph relationships with document metadata.",
    longDescription:
      "Built the pipeline in Python. Neo4j supplies entity relationships, PostgreSQL provides document metadata, and LangGraph orchestrates retrieval and answer generation with LangChain passing evidence to the language model.",
    tags: ["Python", "Neo4j", "PostgreSQL", "LangGraph", "LangChain", "RAG"],
    impact: "Cross-document retrieval with graph context",
    featured: true,
    gradient: "from-cyan-400/20 via-teal-500/10 to-lime-500/20",
  },
  {
    id: "gemma-lora-finetuning",
    title: "Gemma 3 1B Fine-Tuning",
    description:
      "Ran supervised instruction fine-tuning with LoRA and compared adapter-enabled outputs against the base model.",
    longDescription:
      "Fine-tuned Gemma 3 1B using a custom prompt-response dataset and parameter-efficient LoRA adapters. Kept the base weights frozen and trained 745,472 adapter parameters, 0.0745% of the model. Built an evaluation harness to save base and tuned outputs with reference answers for 10 held-out prompts, supporting side-by-side review of grounding, instruction following, and unsupported claims.",
    tags: ["Gemma 3 1B", "Transformers", "SFT", "LoRA", "PEFT", "PyTorch"],
    impact: "745,472 trainable adapter parameters",
    featured: true,
    gradient: "from-amber-300/20 via-lime-400/10 to-emerald-500/20",
  },
  {
    id: "customer-churn-prediction",
    title: "Customer Churn Prediction Engine",
    description:
      "Built and benchmarked supervised classifiers with 92.46% accuracy using Decision Tree and Random Forest.",
    longDescription:
      "Prepared the feature space with PCA and addressed class imbalance with SMOTEENN. Compared Decision Tree and Random Forest models in a supervised inference pipeline.",
    tags: ["Scikit-learn", "Random Forest", "Decision Tree", "SMOTEENN", "PCA", "Python"],
    impact: "92.46% accuracy",
    featured: true,
    gradient: "from-cyan-400/20 via-blue-500/10 to-lime-500/20",
  },
];
