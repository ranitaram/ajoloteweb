import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/config/site";

const faqs = [
  {
    question: "¿Me garantizas salir en los primeros lugares de Google?",
    answer:
      "No. Lo que hago es dejar tu perfil completo y optimizado para que la gente te encuentre y pueda dejarte reseñas con facilidad. El orden depende de Google y de tu zona.",
  },
  {
    question: "¿Cuánto tarda?",
    answer: `Normalmente ${site.firstWeekLabel}, una vez que tengo tus datos y fotos. Si falta algo, te digo qué es.`,
  },
  {
    question: "¿Qué necesito para empezar?",
    answer:
      "Nombre del negocio, horarios, fotos y un número de WhatsApp. Si todavía no tienes perfil de Google, te ayudo a crearlo.",
  },
  {
    question: "¿Trabajas solo en Tepic?",
    answer:
      "El servicio está pensado para Tepic y alrededores. También puedo atender negocios de otras ciudades en línea.",
  },
  {
    question: "¿Qué incluye la mensualidad?",
    answer:
      "Hosting y dominio, un ajuste menor al mes, un reporte de vistas, llamadas y mensajes del perfil, y soporte por WhatsApp.",
  },
  {
    question: "¿Cómo empiezo?",
    answer:
      "Mándame un WhatsApp con el mensaje que ya viene escrito y vemos tu caso.",
  },
];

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
