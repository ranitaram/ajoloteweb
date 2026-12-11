import { SectionHeading } from "@/components/SectionHeading";
import { site, type HowItWorksIcon } from "@/config/site";

function ChatIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l1.9-5.2A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
    </svg>
  );
}

function ProfileIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 9.6V20h16V9.6" />
      <path d="M3 9.6 4.4 4h15.2L21 9.6" />
      <path d="M4 9.6a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.3 0" />
      <path d="M9.5 20v-4.5h5V20" />
    </svg>
  );
}

function ChartIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 20h16" />
      <rect x="6" y="12" width="3.2" height="5.5" rx="1" />
      <rect x="11.4" y="8.5" width="3.2" height="9" rx="1" />
      <rect x="16.8" y="5" width="3.2" height="12.5" rx="1" />
    </svg>
  );
}

function StepIcon({
  name,
  className,
}: {
  name: HowItWorksIcon;
  className?: string;
}) {
  if (name === "chat") return <ChatIcon className={className} />;
  if (name === "profile") return <ProfileIcon className={className} />;
  return <ChartIcon className={className} />;
}

export function HowItWorks() {
  const { steps } = site.howItWorks;

  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-title"
      className="scroll-mt-6 px-6 py-16 sm:px-8 md:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="como-funciona-title"
          eyebrow="Cómo funciona"
          title="Tres pasos y quedas listo."
          description="Sin juntas largas ni trámites complicados. Todo se coordina por WhatsApp."
        />

        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.number} className="how-step">
              {index < steps.length - 1 ? (
                <span aria-hidden="true" className="how-connector" />
              ) : null}

              <div className="how-step-card">
                <div className="flex items-start justify-between gap-4">
                  <span className="how-step-number" aria-hidden="true">
                    {step.number}
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-ink">
                    <StepIcon name={step.icon} className="h-5 w-5" />
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>

                <div className="mt-auto pt-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-semibold text-ink">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    {step.tag}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
