import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "infosys",
    company: "Infosys",
    role: "Specialist Programmer",
    period: "Aug 2025 – Present",
    location: "Hyderabad, Telangana",
    current: true,
    bullets: [
      "Designed multi-turn AI workflows in LangGraph and LangChain that retain conversation context across model calls.",
      "Built and deployed FastAPI services on AWS for AI and document retrieval workflows, with Pydantic validation for incoming requests.",
      "Designed agent workflows with explicit validation steps and integrations for agent-to-agent communication (A2A) and tool access (MCP).",
    ],
  },
  {
    id: "pwc",
    company: "PwC",
    role: "Cyber Security Launchpad — Trainee",
    period: "Feb 2025 – Apr 2025",
    location: "Chennai, Tamil Nadu",
    bullets: [
      "Completed intensive technical engineering training in Python, Java (OOP), and SQL, establishing a strong foundation in backend development and data science methodologies.",
      "Gained foundational exposure to DevOps concepts, focusing on version control workflows, CI/CD pipelines, and deployment fundamentals.",
      "Analyzed core cybersecurity frameworks, focusing on threat mitigation, security principles, and enterprise risk management strategies.",
    ],
  },
];
