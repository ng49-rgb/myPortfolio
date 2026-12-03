import type { LucideIcon } from "lucide-react";
import { LayoutGrid, Workflow, Database, Terminal, Github, Linkedin, Mail } from "lucide-react";

export type TabId = "overview" | "agentic" | "ml-logs" | "compiler";

export interface NavNode {
  id: TabId;
  index: string; // directory-style index — this is a real module list, so numbering carries information
  label: string;
  sublabel: string;
  icon: LucideIcon;
}

export const navNodes: NavNode[] = [
  {
    id: "overview",
    index: "00",
    label: "OVERVIEW",
    sublabel: "naveen_gupta.dashboard",
    icon: LayoutGrid,
  },
  {
    id: "agentic",
    index: "01",
    label: "AGENTIC_INTERFACE",
    sublabel: "tour_sathi // rag pipeline",
    icon: Workflow,
  },
  {
    id: "ml-logs",
    index: "02",
    label: "ML_LOGS",
    sublabel: "project registry",
    icon: Database,
  },
  {
    id: "compiler",
    index: "03",
    label: "COMPILER_STACK",
    sublabel: "skills inventory",
    icon: Terminal,
  },
];

export interface ContactVector {
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
}

export const contactVectors: ContactVector[] = [
  {
    label: "github",
    value: "://github.com/ng49-rgb",
    href: "https://github.com/ng49-rgb",
    icon: Github,
  },
  {
    label: "linkedin",
    value: "://linkedin.com/in/naveen-gupta-a446a9352",
    href: "https://linkedin.com/in/naveen-gupta-a446a9352",
    icon: Linkedin,
  },
  {
    label: "email",
    value: "naveengupta0378@gmail.com",
    href: "mailto:naveengupta0378@gmail.com",
    icon: Mail,
  },
];

export interface SystemMetric {
  id: string;
  label: string;
  value: string;
  tone: "live" | "vector" | "keyword" | "fusion" | "neutral";
}

// Top metric bar — read as a status strip an engineer would actually ship:
// real credentials framed as "system components" that are all "checking out"
export const systemMetrics: SystemMetric[] = [
  { id: "status", label: "STATUS", value: "ONLINE", tone: "live" },
  { id: "degree", label: "B.TECH · CSE", value: "BPIT — CGPA 9.39 / 10.0", tone: "vector" },
  { id: "cert", label: "CERTIFIED", value: "Oracle · Agentic AI Foundations Associate", tone: "fusion" },
  { id: "track", label: "FOCUS", value: "LLM & Agentic AI Systems", tone: "keyword" },
];
