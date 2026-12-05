import { SectionHeading } from "@/components/ui/section-heading";
import { RagVisualizer } from "./rag-visualizer";
import { VisionDemo } from "./vision-demo";

export function AiLabSection() {
  return (
    <section id="ai-lab" className="relative border-b border-line py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 grid-backdrop opacity-30" aria-hidden />
      <div className="shell relative">
        <SectionHeading
          index="04"
          eyebrow="AI Lab"
          title={
            <>
              Look inside the pipeline.
              <br />
              <span className="text-muted">Then check what is simulated.</span>
            </>
          }
          description="Two interactive explanations: the seven stages of a retrieval-augmented generation pipeline, and how a pothole detector's output is presented. Both run on illustrative data, and both say so on the interface."
        />

        <div className="mt-12 space-y-6">
          <RagVisualizer />
          <VisionDemo />
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            {
              title: "No visitor files",
              body: "Nothing you do here is uploaded. The RAG stages use fixed sample payloads.",
            },
            {
              title: "No invented metrics",
              body: "Scores shown in the vision demo are sample presentation values, not model measurements.",
            },
            {
              title: "No hidden keys",
              body: "There are no model keys in the client bundle because no inference call is made from the browser.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-xl border border-line bg-white/[0.02] p-4">
              <h3 className="text-[0.82rem] font-semibold text-cream">{item.title}</h3>
              <p className="mt-1.5 text-[0.78rem] leading-relaxed text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
