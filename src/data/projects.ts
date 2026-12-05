export interface ProjectLink {
  label: string;
  href: string;
}

export interface ArchitectureStep {
  label: string;
  detail: string;
}

export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  category: string;
  year: string;
  role: string;
  summary: string;
  image: string;
  imageAlt: string;
  accent: string;
  stack: string[];
  repo: string;
  demo: string | null;
  demoNote?: string;
  problem: string;
  goals: string[];
  users: string[];
  solution: string[];
  architecture: ArchitectureStep[];
  implementation: { title: string; body: string }[];
  rationale: { tech: string; why: string }[];
  results: string[];
  resultsNote: string;
  limitations: string[];
  future: string[];
  links?: ProjectLink[];
}

export const projects: Project[] = [
  {
    slug: "pothole-detection",
    title: "Smart Pothole Detection & Maintenance Alert System",
    shortTitle: "Pothole Detection",
    tagline: "YOLOv8 detection, severity classification and a maintenance alert workflow.",
    category: "Computer Vision · Applied ML",
    year: "2025",
    role: "Solo project — dataset, model, API and alert workflow",
    summary:
      "A computer-vision pipeline that detects potholes in road imagery, classifies severity, logs each event through a Flask REST API and raises a maintenance alert so a repair can be scheduled.",
    image: "/images/pothole-detection.jpg",
    imageAlt:
      "Illustration of a road at dusk with cyan bounding boxes drawn around detected potholes.",
    accent: "#2ee6d6",
    stack: ["Python", "YOLOv8", "Scikit-learn", "Flask", "SQLite", "OpenCV", "SMTP", "REST API"],
    repo: "https://github.com/1nc23cd039pranav/pothole_detection",
    demo: null,
    demoNote:
      "No public inference endpoint is deployed, so this case study ships no live demo. The AI Lab on the home page runs a clearly labelled simulation.",
    problem:
      "Road defects are usually found by manual inspection or public complaint. That process is slow, inconsistent between inspectors, and gives maintenance teams little structured data to prioritise work by severity or location.",
    goals: [
      "Detect potholes in road imagery and return their location as bounding boxes.",
      "Assign a Low / Medium / High severity class so repairs can be triaged.",
      "Record each detection as a structured event instead of a one-off prediction.",
      "Trigger a maintenance alert workflow that a human operator can act on.",
      "Expose everything through a small REST API that a dashboard could consume.",
    ],
    users: [
      "Municipal road-maintenance teams triaging reports",
      "Civic technologists building inspection tooling",
      "Reviewers evaluating applied computer-vision work",
    ],
    solution: [
      "A YOLOv8 model is fine-tuned for pothole detection on a small hand-labelled road dataset.",
      "Detections are converted into features (relative box area, aspect ratio, detection confidence) and passed to a Random Forest classifier that assigns Low, Medium or High severity.",
      "A Flask REST API accepts an image, runs detection and severity classification, and writes the result into SQLite as an event with a timestamp and severity label.",
      "A threshold on severity and repeat detections composes an alert payload that is dispatched over SMTP, giving the maintenance workflow a notification channel rather than a dashboard nobody watches.",
      "OpenCV handles image loading and annotation so detections can be reviewed visually.",
    ],
    architecture: [
      { label: "Road image", detail: "Uploaded to the Flask endpoint or processed frame by frame" },
      { label: "OpenCV preprocessing", detail: "Decode, resize and normalise the frame" },
      { label: "YOLOv8 detector", detail: "Returns pothole bounding boxes and detection confidence" },
      { label: "Feature extraction", detail: "Box area ratio, aspect ratio and confidence per detection" },
      { label: "Random Forest severity", detail: "Classifies each detection as Low, Medium or High" },
      { label: "SQLite event log", detail: "Persists detection, severity, timestamp and source" },
      { label: "Alert workflow", detail: "Composes an SMTP maintenance notification above a severity threshold" },
    ],
    implementation: [
      {
        title: "Dataset and labelling",
        body: "The resume describes a 120-image dataset with three classes. That is a small dataset: it supports a working proof of concept, not a general-purpose road inspector. The case study documents the size explicitly so the reported scores are read in context. Images were labelled with bounding boxes around pothole regions and split into train/validation/test partitions.",
      },
      {
        title: "Detection with YOLOv8",
        body: "YOLOv8 was chosen for a single-stage detector that runs on CPU at interactive speed. The model was fine-tuned on the labelled set and evaluated on the held-out split. Inference is wrapped in a small module so the API layer does not depend on training code.",
      },
      {
        title: "Severity classification",
        body: "Severity is a separate supervised step rather than a second detection head. Features derived from each box (relative area, aspect ratio, confidence) feed a Random Forest, which keeps the decision rule inspectable and cheap to retrain when the severity definitions change.",
      },
      {
        title: "API and event logging",
        body: "The Flask service exposes prediction endpoints, validates the uploaded file, and writes each accepted detection to SQLite. Persisting events is what turns a detector into an operational tool: the log supports review, counts and repeat-offence checks.",
      },
      {
        title: "Alerting",
        body: "When a detection crosses the configured severity threshold, the service composes a maintenance alert and sends it through SMTP. Credentials are read from server-side configuration, never from the client. The delivery path is a workflow demonstration — a production deployment would need retries, a queue and an audit trail.",
      },
    ],
    rationale: [
      { tech: "YOLOv8", why: "Single-stage detection with a usable CPU inference budget and a simple fine-tuning path." },
      { tech: "Random Forest", why: "Small feature set, fast to train, and easy to explain why a detection was called High severity." },
      { tech: "Flask", why: "Minimal surface area for an inference API that only needs a handful of endpoints." },
      { tech: "SQLite", why: "Zero-operations persistence for an event log in a single-node prototype." },
      { tech: "SMTP", why: "Delivers the alert into a workflow the maintenance team already uses (email) without building a UI first." },
    ],
    results: [
      "Resume-reported: 100% accuracy on the held-out test split and a five-fold cross-validation score for severity classification.",
      "Resume-reported: inference under 50 ms per frame on CPU.",
      "Resume-reported: a 120-image, three-class dataset used for training and evaluation.",
      "Working end-to-end path: image in → detection → severity → stored event → alert out.",
    ],
    resultsNote:
      "These figures are reported from the project's own evaluation, not independently reproduced or measured in a deployed environment. A 120-image dataset with a held-out split is small enough that a perfect test score is a sign of limited data, not production-grade reliability. Treat them as an indication that the pipeline works, not as a benchmark.",
    limitations: [
      "The dataset is small (120 images) and does not cover night, rain, snow, shadows or varied road surfaces.",
      "Accuracy is measured on a small held-out split; no per-class precision/recall breakdown or confusion matrix is published here.",
      "Severity classification depends on heuristic box features rather than physical depth measurement.",
      "No geographic metadata or duplicate-report suppression beyond the event log.",
      "The SMTP alert path is demonstrated, not operated with delivery monitoring or retries.",
      "No public inference endpoint is deployed, so the site does not claim a live demo.",
    ],
    future: [
      "Expand and stratify the dataset, then report precision/recall and calibration per class.",
      "Move from bounding boxes to segmentation for better severity estimation.",
      "Add GPS tagging and deduplicate repeat reports on the same road segment.",
      "Package the model as a quantised edge build for dashcam or phone inference.",
      "Replace SMTP with a queued notification service and add delivery auditing.",
    ],
    links: [
      { label: "Repository", href: "https://github.com/1nc23cd039pranav/pothole_detection" },
    ],
  },
  {
    slug: "tracebloom",
    title: "TraceBloom — Supply Chain Web Application",
    shortTitle: "TraceBloom",
    tagline: "A real-time supply-chain web app with a CI/CD deployment workflow.",
    category: "Full-Stack · Product Engineering",
    year: "2025",
    role: "Frontend and application engineering",
    summary:
      "A React application for tracking supply-chain activity, built from reusable components on Firebase's real-time database, with a GitHub Actions and Vercel deployment pipeline and a code-splitting pass on the bundle.",
    image: "/images/tracebloom.jpg",
    imageAlt:
      "Dark supply-chain dashboard interface with a route map, stage timeline and KPI cards.",
    accent: "#7c9cff",
    stack: ["React", "JavaScript", "Tailwind CSS", "Firebase", "REST APIs", "Vercel", "GitHub Actions"],
    repo: "https://github.com/1nc23cd039pranav/demoproject",
    demo: null,
    demoNote:
      "The repository is public but no live deployment URL is verified for this portfolio, so no demo link is shown.",
    problem:
      "Supply-chain data is usually spread across spreadsheets and disconnected tools, so a change in one stage is not visible to the people waiting on the next one. Small teams need a shared, live view without standing up a backend team.",
    goals: [
      "Provide a single live view of supply-chain stages and records.",
      "Keep the UI consistent through reusable React components.",
      "Update data in real time across clients as records change.",
      "Ship changes continuously through an automated deployment pipeline.",
      "Keep the initial bundle small enough for a usable first load.",
    ],
    users: [
      "Operations teams tracking shipments and inventory",
      "Small businesses without a dedicated engineering team",
      "Developers evaluating frontend architecture and delivery setup",
    ],
    solution: [
      "The interface is composed from reusable React components (layout, tables, status indicators, form controls) so new screens reuse behaviour instead of duplicating markup.",
      "Firebase provides real-time data synchronisation: records update across connected clients without a manual refresh or a custom websocket server.",
      "Tailwind CSS supplies the design system and responsive layout, keeping styles co-located with components.",
      "A GitHub Actions workflow builds and deploys the app to Vercel on push, making every change reviewable at a preview URL.",
      "Large screens are split into lazily loaded route chunks to reduce the initial JavaScript payload.",
    ],
    architecture: [
      { label: "React application", detail: "Reusable component library and route-level screens" },
      { label: "Firebase realtime data", detail: "Live records synchronised across connected clients" },
      { label: "REST integrations", detail: "External data pulled into the application layer" },
      { label: "Tailwind design system", detail: "Responsive layout and consistent component styling" },
      { label: "GitHub Actions", detail: "Build and deploy workflow triggered on push" },
      { label: "Vercel", detail: "Hosting, preview deployments and production delivery" },
    ],
    implementation: [
      {
        title: "Component architecture",
        body: "Screens are assembled from shared primitives rather than page-specific markup. That keeps status badges, tables and form controls behaving identically and makes a new supply-chain stage a composition task instead of a redesign.",
      },
      {
        title: "Real-time data layer",
        body: "Firebase's real-time database is the persistence and sync layer. Components subscribe to the data they render, so a change made by one operator appears for everyone viewing the same supply-chain record.",
      },
      {
        title: "Delivery pipeline",
        body: "The GitHub Actions workflow installs, builds and deploys on push to the main branch, giving each change a preview before it reaches the primary URL. The workflow file is the deployment documentation.",
      },
      {
        title: "Performance work",
        body: "Route-level code splitting keeps the first load focused on the screen being opened. The resume describes this as a code-splitting and performance pass; this case study avoids quoting specific bundle or Lighthouse numbers that are not measured here.",
      },
    ],
    rationale: [
      { tech: "React", why: "Component reuse across many similar operational screens." },
      { tech: "Firebase", why: "Real-time sync and persistence without operating a separate backend." },
      { tech: "Tailwind CSS", why: "Fast, consistent responsive styling with a small design surface." },
      { tech: "Vercel + GitHub Actions", why: "Preview deployments per change with an automated, reproducible build." },
    ],
    results: [
      "A working supply-chain web application with reusable components and real-time data updates.",
      "An automated build-and-deploy workflow on every push.",
      "Route-level code splitting applied to reduce the initial bundle.",
      "Tailwind-based responsive layout across desktop and mobile breakpoints.",
    ],
    resultsNote:
      "This case study is written from the project's repository and resume description. Performance improvements are described qualitatively; no before/after bundle measurements or Lighthouse scores are claimed here because they were not recorded for this page.",
    limitations: [
      "No verified public deployment URL, so the portfolio does not present a live demo.",
      "Firebase client-side access rules determine data security; a production audit of those rules is out of scope here.",
      "The application domain model is functional rather than exhaustive — it does not implement every supply-chain edge case.",
      "No automated test suite is documented in the resume for this project.",
    ],
    future: [
      "Add role-based access control and an audit trail for record changes.",
      "Add automated tests around the data layer and critical flows.",
      "Instrument real performance metrics (LCP, INP) and publish measured results.",
      "Move to typed models and a schema-validated data layer.",
    ],
    links: [{ label: "Repository", href: "https://github.com/1nc23cd039pranav/demoproject" }],
  },
  {
    slug: "knowledge-assistant",
    title: "AI-Powered Knowledge Assistant",
    shortTitle: "Knowledge Assistant",
    tagline: "A retrieval-augmented assistant that answers from your own documents.",
    category: "Generative AI · RAG",
    year: "2026",
    role: "Solo project — RAG pipeline, API and interface",
    summary:
      "A full-stack assistant that ingests PDFs, chunks and embeds their text, retrieves the most relevant passages and generates grounded answers, with JWT authentication, document metadata and conversation history.",
    image: "/images/knowledge-assistant.jpg",
    imageAlt:
      "Dark knowledge-assistant interface with document cards, a question field and an answer panel with citations.",
    accent: "#2f7bff",
    stack: ["React", "Node.js", "Express", "MongoDB", "LangChain", "Gemini API", "JWT"],
    repo: "https://github.com/1nc23cd039pranav/AI-knowledge_assistant",
    demo: null,
    demoNote:
      "No public demo is deployed: a live endpoint would expose a paid model key and accept untrusted uploads. The RAG visualizer on the home page is a labelled simulation of this pipeline.",
    problem:
      "Long documents are slow to search and general-purpose chat models answer from their training data rather than from the document in front of you, so they cannot be trusted on private material. Users need answers grounded in their own files, with the source passages visible.",
    goals: [
      "Ingest PDFs and extract usable text.",
      "Chunk text with overlap so context is not cut at sentence boundaries.",
      "Generate embeddings and retrieve relevant chunks for a question.",
      "Produce answers grounded in retrieved context, not free-form recall.",
      "Support multiple users with authentication and per-user document metadata and history.",
    ],
    users: [
      "Students and researchers searching long PDFs",
      "Teams that need answers from internal documents",
      "Engineers studying a practical RAG implementation",
    ],
    solution: [
      "Uploaded PDFs are parsed and their text extracted, then split into chunks with overlap so a sentence split across a boundary still appears in at least one chunk.",
      "Each chunk is embedded and written to a vector index alongside document metadata and ownership.",
      "A question is embedded with the same model, and the top-k nearest chunks are retrieved.",
      "Retrieved chunks are assembled into a context block and sent to the Gemini model through LangChain with an instruction to answer only from that context.",
      "Express REST endpoints handle authentication (JWT), document upload, conversation history and question answering; MongoDB stores users, document metadata, chunks and messages.",
      "The React client provides document management, chat and conversation history against those endpoints.",
    ],
    architecture: [
      { label: "PDF upload", detail: "Authenticated upload of a document from the React client" },
      { label: "Text extraction", detail: "PDF parsed into raw text with page metadata" },
      { label: "Chunking", detail: "Resume-reported 800-token chunks with 120-token overlap" },
      { label: "Embeddings", detail: "Resume-reported 768-dimensional vectors" },
      { label: "Vector retrieval", detail: "Top-k nearest chunks for the embedded question" },
      { label: "Context assembly", detail: "Retrieved passages formatted with source references" },
      { label: "Gemini response", detail: "Grounded answer generated through LangChain" },
      { label: "MongoDB", detail: "Users, document metadata, chunks and conversation history" },
    ],
    implementation: [
      {
        title: "Ingestion and chunking",
        body: "The pipeline extracts text from PDFs, then splits it into chunks of roughly 800 tokens with 120 tokens of overlap (resume-reported parameters). Overlap protects retrieval quality at chunk boundaries: a passage that straddles two chunks is still fully present in one of them.",
      },
      {
        title: "Embeddings and retrieval",
        body: "Chunks are embedded into 768-dimensional vectors and indexed for similarity search. At query time the question is embedded with the same model and the nearest chunks are retrieved, which is what limits the model to the user's own material.",
      },
      {
        title: "Grounded generation",
        body: "Retrieved chunks are assembled into a bounded context window and passed to Gemini with a grounding instruction. Keeping the prompt bounded matters: dumping whole documents into the model is slower, more expensive and less accurate.",
      },
      {
        title: "Application layer",
        body: "Express exposes REST endpoints for auth, upload, listing documents, asking questions and fetching history. JWT guards every private route; MongoDB stores users, document metadata, chunks and messages so a returning user sees their own documents and conversations.",
      },
      {
        title: "Interface",
        body: "The React client keeps document management and conversation in one place: upload a file, ask a question, read the answer, and return to earlier conversations. Errors and empty states are handled in the UI rather than leaving a spinner.",
      },
    ],
    rationale: [
      { tech: "RAG over fine-tuning", why: "Documents change often; retrieval keeps answers current without retraining a model." },
      { tech: "LangChain", why: "Composable loaders, splitters, retrievers and model calls instead of hand-rolled glue." },
      { tech: "Gemini API", why: "Strong generation quality with a simple server-side API surface." },
      { tech: "MongoDB", why: "Flexible documents for metadata, chunks and conversation history in one store." },
      { tech: "JWT", why: "Stateless authentication for a REST API with per-user document ownership." },
    ],
    results: [
      "A working end-to-end RAG flow: upload → extract → chunk → embed → retrieve → answer.",
      "Per-user document metadata and conversation history persisted in MongoDB.",
      "JWT-protected REST API for documents and chat.",
      "Resume-reported pipeline parameters: 800-token chunks, 120-token overlap, 768-dimensional embeddings.",
    ],
    resultsNote:
      "The resume mentions both MongoDB Atlas Vector Search and FAISS in the pipeline. The repository should be treated as the source of truth for which store is actually used; this page does not claim both operate in one production architecture. Retrieval quality (recall@k, answer faithfulness) is not measured here.",
    limitations: [
      "The active vector store (Atlas Vector Search vs FAISS) is not confirmed on this page and needs verification against the repository.",
      "No retrieval evaluation harness: recall@k, answer faithfulness and hallucination rates are unmeasured.",
      "No public deployment because a live endpoint would expose a paid model key and accept untrusted uploads.",
      "Document handling is not hardened for adversarial PDFs, very large files or rate limiting.",
      "Token and embedding parameters come from the resume and should be re-read from the code before being quoted as exact.",
    ],
    future: [
      "Publish an evaluation set and measure retrieval recall and answer faithfulness.",
      "Add hybrid search (BM25 + vectors) and a reranking stage.",
      "Stream responses and show inline citations per sentence.",
      "Add ingestion queues, file-size limits and per-user rate limiting.",
      "Document the confirmed vector store and deployment topology in the repository README.",
    ],
    links: [
      { label: "Repository", href: "https://github.com/1nc23cd039pranav/AI-knowledge_assistant" },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
