export interface TechItem {
  name: string;
  level: number;
  icon: string;
  projects: number;
  color: string;
}

export interface TechCategory {
  id: string;
  label: string;
  icon: string;
  accent: string;
  items: TechItem[];
}

export const techData: TechCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    icon: "Monitor",
    accent: "#00f0ff",
    items: [
      { name: "React", level: 92, icon: "⚛️", projects: 18, color: "#61dafb" },
      { name: "Next.js", level: 88, icon: "▲", projects: 12, color: "#ffffff" },
      { name: "Vue", level: 75, icon: "💚", projects: 6, color: "#42b883" },
      { name: "TypeScript", level: 90, icon: "🔷", projects: 20, color: "#3178c6" },
      { name: "Tailwind", level: 85, icon: "🎨", projects: 15, color: "#06b6d4" },
      { name: "Framer Motion", level: 78, icon: "✨", projects: 8, color: "#ff4d6d" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    icon: "Server",
    accent: "#a855f7",
    items: [
      { name: "Node.js", level: 85, icon: "🟢", projects: 10, color: "#3c873a" },
      { name: "Python", level: 80, icon: "🐍", projects: 8, color: "#3776ab" },
      { name: "Go", level: 65, icon: "🐹", projects: 4, color: "#00add8" },
      { name: "NestJS", level: 72, icon: "🐱", projects: 5, color: "#e0234e" },
      { name: "GraphQL", level: 70, icon: "◈", projects: 6, color: "#e10098" },
      { name: "REST API", level: 90, icon: "🔗", projects: 20, color: "#10b981" },
    ],
  },
  {
    id: "database",
    label: "Database",
    icon: "Database",
    accent: "#10b981",
    items: [
      { name: "PostgreSQL", level: 82, icon: "🐘", projects: 12, color: "#336791" },
      { name: "MongoDB", level: 78, icon: "🍃", projects: 10, color: "#47a248" },
      { name: "Redis", level: 70, icon: "🔴", projects: 7, color: "#dc382d" },
      { name: "MySQL", level: 75, icon: "🐬", projects: 8, color: "#4479a1" },
      { name: "Prisma", level: 80, icon: "△", projects: 9, color: "#ffffff" },
    ],
  },
  {
    id: "devops",
    label: "DevOps",
    icon: "Cloud",
    accent: "#ec4899",
    items: [
      { name: "Docker", level: 85, icon: "🐳", projects: 15, color: "#2496ed" },
      { name: "Kubernetes", level: 68, icon: "⎈", projects: 5, color: "#326ce5" },
      { name: "AWS", level: 75, icon: "☁️", projects: 8, color: "#ff9900" },
      { name: "CI/CD", level: 82, icon: "🔄", projects: 12, color: "#1890ff" },
      { name: "Nginx", level: 72, icon: "🟩", projects: 6, color: "#009639" },
    ],
  },
  {
    id: "ai",
    label: "AI / LLM",
    icon: "Brain",
    accent: "#f59e0b",
    items: [
      { name: "LangChain", level: 70, icon: "⛓️", projects: 4, color: "#f1c40f" },
      { name: "OpenAI API", level: 80, icon: "🧠", projects: 6, color: "#10a37f" },
      { name: "Vector DB", level: 65, icon: "📊", projects: 3, color: "#9333ea" },
      { name: "Prompt Eng.", level: 78, icon: "💡", projects: 5, color: "#f59e0b" },
    ],
  },
];
