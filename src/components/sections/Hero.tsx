import Link from "next/link";
import { formatPrice, site, whatsappUrl } from "@/config/site";
import { Logo } from "@/components/Logo";
import { PhoneMockup } from "@/components/PhoneMockup";
import { ReviewToast } from "@/components/ReviewToast";
import { WhatsAppButton, WhatsAppIcon } from "@/components/WhatsAppButton";

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-glow-aqua blur-3xl" />
        <div className="absolute -left-28 top-40 h-72 w-72 rounded-full bg-glow-rosa blur-3xl" />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, var(--color-dot) 1px, transparent 0)",
            backgroundSize: "22px 22px",
          }}
        />
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
        <header className="flex items-center justify-between py-5">
          <Link
            href="/"
            aria-label="Ajoloteweb, inicio"
            className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            <Logo />
          </Link>
          <div className="flex items-center gap-4">
            <nav
              aria-label="Secciones"
              className="hidden items-center gap-5 text-sm font-medium text-muted lg:flex"
            >
              <a
                href="#como-funciona"
                className="rounded transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                Cómo funciona
              </a>
              <a
                href="#demos"
                className="rounded transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                Demos
              </a>
              <a
                href="#precios"
                className="rounded transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                Precios
              </a>
              <a
                href="#preguntas"
                className="rounded transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                Preguntas
              </a>
            </nav>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-2 text-sm font-semibold text-ink transition hover:border-accent hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4 text-accent" />
              WhatsApp
            </a>
          </div>
        </header>

        <div className="grid items-center gap-12 pb-20 pt-6 md:grid-cols-[1.05fr_0.95fr] md:gap-10 md:pb-28 md:pt-10">
          <div>
            <span className="inline-flex animate-rise items-center gap-2 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-sm font-medium text-ink">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              {site.city}
            </span>

            <h1
              className="mt-5 animate-rise font-display text-4xl font-semibold leading-[1.04] tracking-tight text-ink sm:text-5xl lg:text-6xl"
              style={{ animationDelay: "80ms" }}
            >
              Que más clientes te encuentren en Google y te escriban por
              WhatsApp.
            </h1>

            <p
              className="mt-5 max-w-xl animate-rise text-lg leading-relaxed text-muted"
              style={{ animationDelay: "160ms" }}
            >
              Dejo listo tu perfil de Google, tu WhatsApp y tu página web, con
              un sistema para que tus clientes te dejen su reseña.
            </p>

            <div
              className="mt-7 flex animate-rise flex-col gap-3"
              style={{ animationDelay: "240ms" }}
            >
              <WhatsAppButton className="w-full sm:w-auto sm:self-start">
                Quiero que me encuentren
              </WhatsAppButton>
              <p className="text-sm text-muted">
                Desde{" "}
                <span className="font-semibold text-ink">
                  {formatPrice(site.prices.setup)}
                </span>{" "}
                + {formatPrice(site.prices.monthly)} al mes
              </p>
            </div>

            {site.pricing.pilotOffer.trim().length > 0 && (
              <p
                className="mt-4 inline-flex animate-rise items-center gap-2 text-sm font-medium text-ink"
                style={{ animationDelay: "300ms" }}
              >
                <span className="h-2 w-2 rounded-full bg-highlight" aria-hidden="true" />
                {site.pricing.pilotOffer}
              </p>
            )}
          </div>

          <div className="animate-rise" style={{ animationDelay: "200ms" }}>
            <div className="flex flex-col items-center">
              <ReviewToast className="mb-4 md:mr-4 md:mb-5 md:self-end" />
              <PhoneMockup
                businessName="Salón Aurora"
                category="Salón de belleza"
                city={site.city}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
