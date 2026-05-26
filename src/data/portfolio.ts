import React from "react";
import { Project, BlogPost } from "../types";
import { 
  Code2, 
  Layers, 
  Palette, 
  Cpu, 
  Brain, 
  Network, 
  Database, 
  GitBranch, 
  Globe 
} from "lucide-react";

export interface SkillItem {
  id: string;
  name: string;
  descKey: "skillsDesc_JS" | "skillsDesc_React" | "skillsDesc_UIUX" | "skillsDesc_Blockchain" | "skillsDesc_ML" | "skillsDesc_Networking" | "skillsDesc_Databases" | "skillsDesc_DataStructures" | "skillsDesc_WebDev";
  iconComponent: React.ComponentType<{ className?: string }>;
  color: string; // Tailwind pink/purple/lavender shade
  percent: number; // For elegant aesthetic counters
}

export const skillsList: SkillItem[] = [
  {
    id: "js",
    name: "JavaScript",
    descKey: "skillsDesc_JS",
    iconComponent: Code2,
    color: "from-pink-400 to-rose-300",
    percent: 95
  },
  {
    id: "react",
    name: "React",
    descKey: "skillsDesc_React",
    iconComponent: Layers,
    color: "from-purple-400 to-indigo-300",
    percent: 92
  },
  {
    id: "uiux",
    name: "UI/UX Design",
    descKey: "skillsDesc_UIUX",
    iconComponent: Palette,
    color: "from-fuchsia-400 to-pink-300",
    percent: 96
  },
  {
    id: "blockchain",
    name: "Blockchain Technology",
    descKey: "skillsDesc_Blockchain",
    iconComponent: Cpu,
    color: "from-violet-400 to-purple-300",
    percent: 88
  },
  {
    id: "ml",
    name: "Machine Learning",
    descKey: "skillsDesc_ML",
    iconComponent: Brain,
    color: "from-rose-400 to-purple-300",
    percent: 82
  },
  {
    id: "networking",
    name: "Networking",
    descKey: "skillsDesc_Networking",
    iconComponent: Network,
    color: "from-indigo-400 to-pink-300",
    percent: 85
  },
  {
    id: "databases",
    name: "Database Systems",
    descKey: "skillsDesc_Databases",
    iconComponent: Database,
    color: "from-purple-400 to-rose-300",
    percent: 90
  },
  {
    id: "datastructures",
    name: "Data Structures",
    descKey: "skillsDesc_DataStructures",
    iconComponent: GitBranch,
    color: "from-fuchsia-400 to-violet-300",
    percent: 91
  },
  {
    id: "webdev",
    name: "Web Development",
    descKey: "skillsDesc_WebDev",
    iconComponent: Globe,
    color: "from-pink-400 to-purple-300",
    percent: 98
  }
];

export const projectsList: Project[] = [
  {
    id: "gridvault",
    titleKey: "gridvault",
    descKey: "gridvault",
    tags: ["React", "Blockchain", "Tailwind CSS", "Solidity"],
    link: "https://github.com/cyifuzoanabelle/gridvault-web3",
    github: "https://github.com/cyifuzoanabelle/gridvault-web3",
    colorClass: "bg-pink-50/80 dark:bg-purple-950/20 border-pink-200/60 dark:border-purple-800/40"
  },
  {
    id: "irisml",
    titleKey: "irisml",
    descKey: "irisml",
    tags: ["TypeScript", "D3.js", "Machine Learning", "Vite"],
    link: "https://github.com/cyifuzoanabelle/iris-ml-analyzer",
    github: "https://github.com/cyifuzoanabelle/iris-ml-analyzer",
    colorClass: "bg-purple-50/80 dark:bg-fuchsia-950/20 border-purple-200/60 dark:border-fuchsia-800/40"
  },
  {
    id: "pastelspend",
    titleKey: "pastelspend",
    descKey: "pastelspend",
    tags: ["React", "PostgreSQL", "UI/UX Design", "Recharts"],
    link: "https://github.com/cyifuzoanabelle/pastel-budget",
    github: "https://github.com/cyifuzoanabelle/pastel-budget",
    colorClass: "bg-rose-50/80 dark:bg-rose-950/20 border-rose-200/60 dark:border-rose-800/40"
  },
  {
    id: "syncmesh",
    titleKey: "syncmesh",
    descKey: "syncmesh",
    tags: ["WebSockets", "Dijkstra Graph", "React", "Node.js"],
    link: "https://github.com/cyifuzoanabelle/sync-mesh-network",
    github: "https://github.com/cyifuzoanabelle/sync-mesh-network",
    colorClass: "bg-indigo-50/80 dark:bg-indigo-950/20 border-indigo-200/60 dark:border-indigo-800/40"
  }
];

export const blogPostsList: BlogPost[] = [
  {
    id: "emotion",
    titleKey: "emotion",
    excerptKey: "emotion",
    contentKey: "emotion",
    date: "2026-05-18",
    readTimeKey: "emotion",
    categoryKey: "emotion",
    colorClass: "border-pink-200 hover:border-pink-300 dark:border-purple-900 dark:hover:border-purple-700"
  },
  {
    id: "web3",
    titleKey: "web3",
    excerptKey: "web3",
    contentKey: "web3",
    date: "2026-04-29",
    readTimeKey: "web3",
    categoryKey: "web3",
    colorClass: "border-purple-200 hover:border-purple-300 dark:border-fuchsia-900 dark:hover:border-fuchsia-700"
  },
  {
    id: "networking",
    titleKey: "networking",
    excerptKey: "networking",
    contentKey: "networking",
    date: "2026-03-12",
    readTimeKey: "networking",
    categoryKey: "networking",
    colorClass: "border-indigo-200 hover:border-indigo-300 dark:border-indigo-900 dark:hover:border-indigo-700"
  }
];
