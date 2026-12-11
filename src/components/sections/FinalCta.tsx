import { formatPrice, site } from "@/config/site";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export function FinalCta() {
  return (
    <section
      id="contacto"
      aria-labelledby="final-cta-title"
      className="scroll-mt-6 px-5 py-16 sm:px-6 md:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-panel px-6 py-12 sm:px-10 md:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full bg-glow-aqua blur-3xl" />
            <div className="absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-glow-rosa blur-3xl" />
          </div>

          <div className="max-w-2xl">
            <h2
              id="final-cta-title"
              className="font-display text-3xl font-semibold leading-tight text-panel-ink sm:text-4xl"
            >
              Que te encuentren, te escriban y te recomienden.
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-panel-ink/80">
              Cuéntame de tu negocio y te digo qué necesita. Sin compromiso.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <WhatsAppButton className="w-full sm:w-auto">
                Escríbeme por WhatsApp
              </WhatsAppButton>
              <p className="text-sm text-panel-ink/75">
                Desde {formatPrice(site.prices.setup)} +{" "}
                {formatPrice(site.prices.monthly)} al mes
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
