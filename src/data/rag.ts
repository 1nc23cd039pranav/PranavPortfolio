export interface RagStage {
  id: string;
  index: number;
  title: string;
  shortTitle: string;
  summary: string;
  detail: string;
  sample: { label: string; value: string; mono?: boolean }[];
}

export const ragStages: RagStage[] = [
  {
    id: "ingest",
    index: 1,
    title: "Document ingestion",
    shortTitle: "Ingest",
    summary: "A PDF is accepted, identified and queued for processing.",
    detail:
      "The user uploads a document to the authenticated API. The file is validated, its metadata is stored, and the raw bytes are handed to the extraction step. In this portfolio's assistant this is a single PDF upload; a production system would add virus scanning, size limits and per-user rate limiting.",
    sample: [
      { label: "File (simulated)", value: "pothole_maintenance_report.pdf" },
      { label: "Pages", value: "12" },
      { label: "Size", value: "1.8 MB" },
      { label: "Owner", value: "authenticated user" },
    ],
  },
  {
    id: "extract",
    index: 2,
    title: "Text extraction",
    shortTitle: "Extract",
    summary: "The document is parsed into raw text, preserving page references.",
    detail:
      "PDF parsing pulls text out of each page. Keeping page numbers with the text matters: an answer is only useful if a reviewer can jump back to the passage it came from. Layout-heavy documents (tables, multi-column pages) need extra handling and are a known weak point of naive extractors.",
    sample: [
      { label: "Extracted characters", value: "24,610" },
      { label: "Page references kept", value: "yes" },
      { label: "Tables", value: "not extracted in this pipeline" },
    ],
  },
  {
    id: "chunk",
    index: 3,
    title: "Chunking with overlap",
    shortTitle: "Chunk",
    summary: "Text is split into overlapping windows so context is not cut.",
    detail:
      "The extractor output is split into chunks of roughly 800 tokens with 120 tokens of overlap (parameters reported for the knowledge assistant project). Overlap is the cheap insurance policy of RAG: a sentence that straddles a boundary still appears intact in the neighbouring chunk.",
    sample: [
      { label: "Chunk size", value: "800 tokens" },
      { label: "Overlap", value: "120 tokens" },
      { label: "Chunk (simulated)", value: "\"…severity is assigned from the box area ratio…\"" },
      { label: "Chunks for this PDF", value: "38" },
    ],
  },
  {
    id: "embed",
    index: 4,
    title: "Embedding generation",
    shortTitle: "Embed",
    summary: "Each chunk becomes a dense vector that encodes its meaning.",
    detail:
      "Every chunk is sent to an embedding model and returned as a fixed-length numeric vector. Chunks with similar meaning end up with similar vectors, which is what makes semantic search possible: the query does not need to share exact words with the passage.",
    sample: [
      { label: "Dimensions", value: "768" },
      { label: "Batch size", value: "16 chunks" },
      { label: "Vector prefix (simulated)", value: "[0.0142, −0.0813, 0.0227, …]" },
    ],
  },
  {
    id: "index",
    index: 5,
    title: "Vector indexing & retrieval",
    shortTitle: "Retrieve",
    summary: "The question is embedded and the nearest chunks are retrieved.",
    detail:
      "Chunk vectors are stored in a vector index scoped to the document owner. At query time the question is embedded with the same model and the top-k nearest chunks are returned. Ownership scoping is the security boundary — without it, retrieval can leak another user's documents into a prompt.",
    sample: [
      { label: "Query (simulated)", value: "\"How is severity classified?\"" },
      { label: "Top-k", value: "4 chunks" },
      { label: "Best similarity", value: "0.84" },
      { label: "Scope", value: "owner-filtered index" },
    ],
  },
  {
    id: "context",
    index: 6,
    title: "Context assembly",
    shortTitle: "Assemble",
    summary: "Retrieved chunks become a bounded, cited context block.",
    detail:
      "Retrieved chunks are ordered, trimmed to fit the model's context budget and labelled with their source page. The instruction tells the model to answer only from this block. Bounding the context is both a cost decision and an accuracy decision: more text is not better if it buries the relevant passage.",
    sample: [
      { label: "Chunks in prompt", value: "4" },
      { label: "Context tokens", value: "2,140" },
      { label: "Grounding rule", value: "answer only from provided context" },
    ],
  },
  {
    id: "generate",
    index: 7,
    title: "Response generation",
    shortTitle: "Generate",
    summary: "The model answers from the context and cites its sources.",
    detail:
      "The language model composes an answer from the assembled context rather than from parametric memory. The response and the source references are stored with the conversation so the user can revisit the exchange. Claims that cannot be supported by the retrieved context should be refused, not invented.",
    sample: [
      { label: "Model", value: "Gemini via LangChain" },
      { label: "Answer (simulated)", value: "\"Severity uses a Random Forest over box features…\"" },
      { label: "Sources", value: "pp. 4–5" },
      { label: "Stored", value: "message + sources per conversation" },
    ],
  },
];
