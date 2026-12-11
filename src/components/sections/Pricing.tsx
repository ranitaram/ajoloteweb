import { formatPrice, site } from "@/config/site";
import { SectionHeading } from "@/components/SectionHeading";
import { GradientCard } from "@/components/ui/GradientCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const { pricing } = site;

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 10.5l4 4 8-9" />
    </svg>
  );
}

function FeatureList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-2.5 text-sm leading-snug text-muted"
        >
          <CheckIcon />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function DotList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-2.5 text-sm leading-snug text-muted"
        >
          <span
            aria-hidden="true"
            className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-muted/70"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ChevronIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-4 w-4 shrink-0 transition-transform duration-300 group-open:rotate-180"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 8l5 5 5-5" />
    </svg>
  );
}

export function Pricing() {
  const packageMessage = `Hola, quiero el Paquete Ajoloteweb: pago inicial de ${formatPrice(
    site.prices.setup,
  )} y ${formatPrice(site.prices.monthly)} al mes. ¿Cómo empezamos?`;

  return (
    <section
      id="precios"
      aria-labelledby="precios-title"
      className="scroll-mt-6 px-5 py-16 sm:px-6 md:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          id="precios-title"
          eyebrow="Precios"
          title="Lo que cuesta."
          description="Un pago inicial para dejarlo todo listo y una mensualidad para mantenerlo al día."
        />

        <GradientCard className="mx-auto mt-8 w-full max-w-[900px]">
          <div className="p-5 sm:p-8">
            <div className="text-center">
              <h3 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Paquete Ajoloteweb
              </h3>
              <p className="mt-2 text-base text-muted">
                Hoy {formatPrice(site.prices.setup)}. Después,{" "}
                {formatPrice(site.prices.monthly)} al mes.
              </p>
            </div>

            <div className="mt-7 grid gap-4 md:grid-cols-2 md:gap-5">
              <div className="flex h-full flex-col rounded-2xl border border-line bg-page/50 p-5 sm:p-6">
                <h4 className="font-display text-lg font-semibold text-ink">
                  Lo dejo listo
                </h4>
                <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
                  <span className="font-display text-4xl font-semibold tracking-tight text-ink">
                    {formatPrice(site.prices.setup)}
                  </span>
                  <span className="text-sm font-medium text-muted">
                    Pago único
                  </span>
                </p>
                <FeatureList items={site.setupIncludes} />
              </div>

              <div className="flex h-full flex-col rounded-2xl border border-line bg-page/50 p-5 sm:p-6">
                <h4 className="font-display text-lg font-semibold text-ink">
                  Lo mantengo al día
                </h4>
                <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
                  <span className="font-display text-4xl font-semibold tracking-tight text-ink">
                    {formatPrice(site.prices.monthly)}
                  </span>
                  <span className="text-sm font-medium text-muted">al mes</span>
                </p>
                <FeatureList items={site.monthlyIncludes} />
              </div>
            </div>

            <div className="mt-7 flex flex-col items-center">
              <WhatsAppButton
                message={packageMessage}
                className="w-full sm:w-auto"
              >
                Quiero mi paquete
              </WhatsAppButton>
              {pricing.deliveryTime.trim() ? (
                <p className="mt-3 text-center text-sm text-muted">
                  {pricing.deliveryTime}
                </p>
              ) : null}
            </div>

            <details className="group mt-7 border-t border-line pt-4">
              <summary className="mx-[-0.5rem] flex cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-2 py-2 text-sm font-semibold text-ink transition hover:bg-page/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink [&::-webkit-details-marker]:hidden">
                {pricing.details.summary}
                <ChevronIcon />
              </summary>

              <div className="mt-5 grid gap-6 md:grid-cols-2">
                <section aria-labelledby="precios-detalle-inicial">
                  <h5
                    id="precios-detalle-inicial"
                    className="text-sm font-semibold text-ink"
                  >
                    {pricing.details.setupTitle}
                  </h5>
                  <FeatureList items={pricing.details.setup} />
                </section>

                <section aria-labelledby="precios-detalle-mensual">
                  <h5
                    id="precios-detalle-mensual"
                    className="text-sm font-semibold text-ink"
                  >
                    {pricing.details.monthlyTitle}
                  </h5>
                  <FeatureList items={pricing.details.monthly} />
                </section>

                <section aria-labelledby="precios-detalle-no-incluye">
                  <h5
                    id="precios-detalle-no-incluye"
                    className="text-sm font-semibold text-ink"
                  >
                    {pricing.details.notIncludedTitle}
                  </h5>
                  <DotList items={pricing.details.notIncluded} />
                </section>

                <section aria-labelledby="precios-detalle-necesito">
                  <h5
                    id="precios-detalle-necesito"
                    className="text-sm font-semibold text-ink"
                  >
                    {pricing.details.needTitle}
                  </h5>
                  <DotList items={pricing.details.need} />
                </section>
              </div>
            </details>
          </div>
        </GradientCard>

        {pricing.pilotOffer.trim() ? (
          <p className="mx-auto mt-5 max-w-[900px] rounded-2xl border border-accent/40 bg-accent-soft px-4 py-3 text-center text-sm font-medium text-ink">
            {pricing.pilotOffer}
          </p>
        ) : null}
      </div>
    </section>
  );
}
