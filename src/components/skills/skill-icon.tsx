import {
  BarChart3,
  Binary,
  Blocks,
  BookOpen,
  Boxes,
  Braces,
  Brain,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  Eye,
  Flame,
  GitBranch,
  Github,
  Globe,
  HardDrive,
  Layers,
  LayoutGrid,
  LineChart,
  Link2,
  MessageSquare,
  Network,
  PieChart,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  Table,
  Terminal,
  Trophy,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  "Machine Learning": Brain,
  "Deep Learning": Network,
  "Scikit-learn": Blocks,
  PyTorch: Flame,
  NLP: MessageSquare,
  "Computer Vision (YOLOv8)": Eye,
  LangChain: Link2,
  RAG: Layers,
  Embeddings: Boxes,
  "Gemini API": Sparkles,
  Python: Code2,
  "C++": Binary,
  JavaScript: Braces,
  Pandas: Table,
  NumPy: LayoutGrid,
  Matplotlib: LineChart,
  Seaborn: BarChart3,
  Django: Server,
  FastAPI: Zap,
  "REST APIs": Globe,
  "Node.js / Express": Server,
  Flask: Container,
  Firebase: Flame,
  JWT: ShieldCheck,
  "Power BI": BarChart3,
  Excel: Table,
  "Business Intelligence": PieChart,
  MySQL: Database,
  MongoDB: Database,
  SQLite: HardDrive,
  "AWS S3": Cloud,
  "AWS EC2": Cpu,
  "AWS SageMaker": Brain,
  Docker: Container,
  "CI/CD": Workflow,
  "GitHub Actions": GitBranch,
  Vercel: Rocket,
  Git: GitBranch,
  GitHub: Github,
  "Jupyter Notebook": BookOpen,
  "VS Code": Terminal,
  Kaggle: Trophy,
};

/**
 * A small extruded "3D" icon tile used for every skill.
 * The depth comes from layered highlights/shadows rather than an image,
 * so each of the 40+ skills keeps its own recognisable glyph.
 */
export function SkillIcon({
  skill,
  accent,
  size = "md",
  className,
}: {
  skill: string;
  accent: string;
  size?: "sm" | "md";
  className?: string;
}) {
  const Icon = icons[skill] ?? Sparkles;

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center rounded-[0.55rem] border border-white/12",
        "bg-[linear-gradient(155deg,rgba(255,255,255,0.16),rgba(255,255,255,0.02)_45%,rgba(0,0,0,0.35))]",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-2px_3px_rgba(0,0,0,0.55),0_6px_12px_-6px_rgba(0,0,0,0.9)]",
        "transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105",
        size === "md" ? "size-9" : "size-7",
        className
      )}
      style={{
        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -2px 3px rgba(0,0,0,0.55), 0 6px 14px -7px ${accent}80`,
      }}
      aria-hidden
    >
      <span
        className="absolute inset-0 rounded-[inherit] opacity-40 blur-[6px]"
        style={{ background: `radial-gradient(circle at 30% 20%, ${accent}55, transparent 70%)` }}
      />
      <Icon
        className={cn("relative", size === "md" ? "size-4" : "size-3.5")}
        style={{ color: accent }}
        strokeWidth={1.8}
      />
    </span>
  );
}
