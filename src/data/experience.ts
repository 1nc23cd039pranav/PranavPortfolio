export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  org: string;
  location?: string;
  kind: "work" | "education" | "credential" | "achievement";
  summary: string;
  points: string[];
  tags: string[];
  status?: string;
  links?: { label: string; href: string }[];
}

export const timeline: TimelineEntry[] = [
  {
    id: "shopnverse",
    period: "May 2026 — Sep 2026",
    title: "Data Analyst",
    org: "Shopnverse",
    location: "Remote",
    kind: "work",
    summary:
      "Analysis and dashboards for an e-commerce catalogue, working from raw product data through to business-facing reporting.",
    points: [
      "Resume-reported: analysed data across 100+ product categories and built dashboards covering 200+ SKUs.",
      "Resume-reported: contributed to conversion and revenue improvements; the attribution and measurement method should be confirmed before quoting a percentage.",
      "Worked across Python, SQL and Power BI to clean data, define metrics and present findings.",
    ],
    tags: ["Python", "SQL", "Power BI", "Excel", "EDA"],
    status: "Completed",
  },
  {
    id: "ncet",
    period: "2023 — 2027",
    title: "B.E. Computer Science & Engineering (Data Science)",
    org: "Nagarjuna College of Engineering and Technology",
    location: "Bengaluru, India",
    kind: "education",
    summary:
      "Undergraduate engineering degree in data science. Expected graduation September 2027.",
    points: [
      "CGPA 8.00 / 10.",
      "Coursework across algorithms, statistics, machine learning, data engineering and software systems.",
      "Final-year focus on applied ML, computer vision and retrieval-augmented generation.",
    ],
    tags: ["Data Science", "Machine Learning", "Statistics", "Algorithms"],
    status: "In progress",
  },
  {
    id: "oracle-genai",
    period: "2025",
    title: "OCI 2025 Certified Generative AI Professional",
    org: "Oracle Cloud Infrastructure",
    kind: "credential",
    summary:
      "Certification covering generative AI fundamentals, large language models and Oracle Cloud AI services.",
    points: [],
    tags: ["Generative AI", "LLMs", "OCI"],
    status: "Certified",
  },
  {
    id: "cisco-analytics",
    period: "2024",
    title: "Data Analytics Essentials",
    org: "Cisco",
    kind: "credential",
    summary:
      "Foundational data analytics credential: data preparation, analysis workflow and visualisation fundamentals.",
    points: [],
    tags: ["Data Analytics", "Visualisation"],
    status: "Certified",
  },
  {
    id: "research-paper",
    period: "2025",
    title: 'Co-authored research paper — "AI-Powered Finance Tracking System"',
    org: "Research publication",
    kind: "achievement",
    summary:
      "Co-authored a paper describing an AI-assisted system for tracking personal finances.",
    points: [],
    tags: ["Research", "Applied AI"],
  },
  {
    id: "leetcode",
    period: "Ongoing",
    title: "200+ data structures and algorithms problems",
    org: "LeetCode",
    kind: "achievement",
    summary:
      "Resume-reported practice across arrays, trees, graphs and dynamic programming.",
    points: [],
    tags: ["DSA", "Problem solving"],
    links: [{ label: "LeetCode profile", href: "https://leetcode.com/u/pranav01720/" }],
  },
];

export const certifications = timeline.filter((entry) => entry.kind === "credential");
