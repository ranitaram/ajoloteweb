import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/config/site";

function ChevronIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 7.5 10 12l5-4.5" />
    </svg>
  );
}

export function Faq() {
  const faqs = site.faqs;
  return (
    <section
      id="preguntas"
      aria-labelledby="preguntas-title"
      className="scroll-mt-6 border-y border-line bg-surface/60 px-5 py-16 sm:px-6 md:py-20"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          id="preguntas-title"
          eyebrow="Preguntas frecuentes"
          title="Lo que suelen preguntarme."
          description="Si te queda otra duda, escríbeme por WhatsApp y te respondo."
        />

        <div className="mt-8 divide-y divide-line overflow-hidden rounded-3xl border border-line bg-surface">
          {faqs.map((faq) => (
            <details key={faq.question} className="group p-5 sm:p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronIcon className="h-5 w-5 shrink-0 text-accent transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 leading-relaxed text-muted">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
