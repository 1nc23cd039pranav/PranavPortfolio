// Generates public/resume/Pranav_Sharma_Resume.pdf (single page, A4).
// Run: node scripts/make-resume.mjs
import { writeFileSync, mkdirSync } from "node:fs";

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN = 52;
const CONTENT_W = PAGE_W - MARGIN * 2;

const lines = [];
const push = (text, opts = {}) => lines.push({ text, ...opts });

push("PRANAV SHARMA", { font: "F2", size: 21, gap: 20, color: "0.04 0.07 0.12" });
push("AI Engineer  |  Building Intelligent Systems", { font: "F1", size: 10.5, gap: 13, color: "0.1 0.32 0.72" });
push(
  "Bengaluru, India  ·  pranav01720@gmail.com  ·  +91 6005170171  ·  github.com/1nc23cd039pranav  ·  linkedin.com/in/pranav-sharma039",
  { font: "F1", size: 8, gap: 18, color: "0.3 0.35 0.42" }
);

function section(title) {
  push(title.toUpperCase(), { font: "F2", size: 8.5, gap: 12, color: "0.1 0.32 0.72", tracking: true, rule: true });
}

function body(text, opts = {}) {
  push(text, { font: "F1", size: 8.6, gap: 11.4, color: "0.16 0.2 0.26", ...opts });
}

function bullet(text) {
  push("•  " + text, { font: "F1", size: 8.6, gap: 11.4, color: "0.16 0.2 0.26" });
}

function role(title, meta, gap = 10.4) {
  push(title, { font: "F2", size: 9.4, gap, color: "0.04 0.07 0.12" });
  push(meta, { font: "F1", size: 8, gap: 11.8, color: "0.38 0.42 0.48" });
}

section("Summary");
body(
  "Final-year Computer Science & Engineering (Data Science) student building practical ML systems end to end:"
);
body(
  "computer-vision pipelines, retrieval-augmented assistants, REST APIs and the interfaces that use them."
);
push("", { gap: 4 });

section("Education");
role("B.E. Computer Science & Engineering (Data Science)", "Nagarjuna College of Engineering and Technology, Bengaluru  ·  2023 – 2027 (expected Sep 2027)  ·  CGPA 8.00 / 10");
push("", { gap: 4 });

section("Experience");
role("Data Analyst — Shopnverse", "Remote  ·  May 2026 – September 2026");
bullet("Analysed product data across 100+ categories and built dashboards covering 200+ SKUs (resume-reported).");
bullet("Reported conversion and revenue improvements; attribution and measurement method to be confirmed.");
bullet("Worked with Python, SQL and Power BI for cleaning, metric definition and reporting.");
push("", { gap: 4 });

section("Projects");
role("Smart Pothole Detection & Maintenance Alert System", "Python · YOLOv8 · Scikit-learn · Flask · SQLite · OpenCV · SMTP");
bullet("YOLOv8 detector with Low/Medium/High severity classification and a Flask REST API for inference.");
bullet("SQLite event logging and an SMTP maintenance-alert workflow for triaged repairs.");
bullet("Reported: 120-image three-class dataset, 100% test accuracy and five-fold CV, <50 ms/frame on CPU.");
bullet("github.com/1nc23cd039pranav/pothole_detection");
push("", { gap: 3 });

role("AI-Powered Knowledge Assistant", "React · Node.js · Express · MongoDB · LangChain · Gemini API · JWT");
bullet("PDF ingestion, 800-token chunks with 120-token overlap and 768-dimensional embeddings (reported).");
bullet("Vector retrieval and grounded answer generation; JWT auth, document metadata and chat history.");
bullet("github.com/1nc23cd039pranav/AI-knowledge_assistant");
push("", { gap: 3 });

role("TraceBloom — Supply Chain Web Application", "React · JavaScript · Tailwind CSS · Firebase · Vercel · GitHub Actions");
bullet("Reusable React components on Firebase real-time data, with route-level code splitting.");
bullet("Automated build-and-deploy workflow on push; responsive operational interface.");
bullet("github.com/1nc23cd039pranav/demoproject");
push("", { gap: 4 });

section("Skills");
body("Languages & Data: Python, C++, JavaScript, Pandas, NumPy, Matplotlib, Seaborn");
body("AI / ML: Machine Learning, Deep Learning, NLP, Scikit-learn, PyTorch, LangChain, RAG");
body("Web & APIs: Django, FastAPI, Flask, REST APIs, Node.js / Express, Firebase");
body("Databases & BI: MySQL, MongoDB, Power BI, Excel, Business Intelligence");
body("Cloud & DevOps: AWS S3 / EC2 / SageMaker, Docker, CI/CD, Git, GitHub, Vercel");
body("Tools: Jupyter Notebook, VS Code, Kaggle");
push("", { gap: 4 });

section("Certifications & Achievements");
bullet("Oracle Cloud Infrastructure 2025 Certified Generative AI Professional");
bullet("Data Analytics Essentials — Cisco");
bullet("Co-authored research paper: “AI-Powered Finance Tracking System”");
bullet("200+ data structures & algorithms problems on LeetCode (reported)");
push("", { gap: 2 });

section("Notes");
body("Quantified figures above are reported from project and résumé evaluations, not independently audited.", {
  size: 7.4,
  color: "0.42 0.45 0.5",
  gap: 10,
});

const esc = (value) =>
  value.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

let stream = "0.11 0.44 0.86 RG 1.4 w 52 793 m 543 793 l S\n";
let y = 776;
for (const line of lines) {
  if (line.text === "") {
    y -= line.gap ?? 4;
    continue;
  }
  if (line.rule) {
    stream += `0.82 0.86 0.9 RG 0.6 w ${MARGIN} ${y + 9} m ${MARGIN + CONTENT_W} ${y + 9} l S\n`;
  }
  const [r, g, b] = (line.color ?? "0 0 0").split(" ").join(" ").split(" ");
  stream += `${r} ${g} ${b} rg\n`;
  stream += `BT /${line.font} ${line.size} Tf 1 0 0 1 ${MARGIN} ${y.toFixed(2)} Tm (${esc(line.text)}) Tj ET\n`;
  y -= line.gap;
}

if (y < 30) {
  console.warn("Resume content overflowed the page; shorten content before shipping.");
}

const content = Buffer.from(stream, "latin1");

const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>`,
  `<< /Length ${content.length} >>\nstream\n${stream}\nendstream`,
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
];

let pdf = "%PDF-1.4\n";
const offsets = [0];
objects.forEach((object, index) => {
  offsets.push(Buffer.byteLength(pdf, "latin1"));
  pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
});
const xrefStart = Buffer.byteLength(pdf, "latin1");
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (let i = 1; i <= objects.length; i += 1) {
  pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

mkdirSync("public/resume", { recursive: true });
writeFileSync("public/resume/Pranav_Sharma_Resume.pdf", Buffer.from(pdf, "latin1"));
console.log("wrote public/resume/Pranav_Sharma_Resume.pdf", Buffer.byteLength(pdf, "latin1"), "bytes; last y =", y.toFixed(1));
