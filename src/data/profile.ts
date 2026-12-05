export const profile = {
  name: "Pranav Sharma",
  initials: "PS",
  eyebrow: "AI Engineer · Bengaluru, India",
  headline: "AI Engineer building intelligent systems.",
  positioning:
    "Machine Learning, Generative AI, Computer Vision and Full-Stack AI — engineered end to end, from data preparation to a deployed interface.",
  shortBio:
    "Final-year Computer Science & Engineering (Data Science) student who builds practical machine-learning systems: a YOLOv8 pothole detector with a maintenance alert workflow, a retrieval-augmented knowledge assistant, and a supply-chain web application in production deployment flow.",
  location: "Bengaluru, India",
  email: "pranav01720@gmail.com",
  phone: "+91 6005170171",
  github: "https://github.com/1nc23cd039pranav",
  linkedin: "https://www.linkedin.com/in/pranav-sharma039",
  avatarPath: "/images/avatar-3d.jpg",
  resumePath: "/resume/Pranav_Sharma_Resume.pdf",
  resumeFileName: "Pranav_Sharma_AI_Engineer_Resume.pdf",
  siteUrl: "https://pranav-portfolio-sooty.vercel.app",
  availability: "Open to AI/ML internships and entry-level roles",
  focus: [
    "Applied machine learning",
    "Generative AI / RAG",
    "Computer vision",
    "Full-stack AI products",
  ],
} as const;

export const about = {
  intro:
    "I am Pranav Sharma, an aspiring AI/ML engineer based in Bengaluru. My work sits at the point where a model stops being a notebook experiment and starts being a system: cleaned data, an evaluated model, an API around it, an interface someone can use, and a deployment that keeps running.",
  paragraphs: [
    "I am completing a B.E. in Computer Science & Engineering (Data Science) at Nagarjuna College of Engineering and Technology, Bengaluru (2023–2027). Alongside coursework I build projects that exercise the full pipeline — the pothole detection system combines a YOLOv8 detector, severity classification, a Flask REST API, SQLite event logging and an alert workflow; the knowledge assistant covers PDF ingestion, chunking, embeddings, vector retrieval and grounded answers.",
    "My engineering interests are computer vision for infrastructure inspection, retrieval-augmented generation that cites its sources, and the unglamorous parts that make AI usable: evaluation methodology, latency budgets, clear error states and interfaces that work on a phone.",
    "I have also worked as a Data Analyst at Shopnverse (remote, May–September 2026), building analysis and dashboards across product categories and SKUs, and I co-authored a research paper on an AI-powered finance tracking system.",
  ],
  principles: [
    {
      title: "Measure, then claim",
      body: "Every metric on this site is labelled with where it came from. Resume-reported numbers are presented as reported, with their evaluation context, not as production benchmarks.",
    },
    {
      title: "Ship the whole system",
      body: "A model is one component. I care about the API contract, the failure states, the data store and the interface around it.",
    },
    {
      title: "Make it legible",
      body: "Pipelines should be explainable to a reviewer in under a minute — that is why the AI Lab on this site animates each stage instead of hiding it.",
    },
  ],
} as const;
