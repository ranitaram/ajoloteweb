import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";
import { GradientCard } from "@/components/ui/GradientCard";
import { site, type Demo } from "@/config/site";

const tones = [
  "bg-gradient-to-br from-rosa-soft via-lila to-aqua-soft",
  "bg-gradient-to-br from-rosa via-rosa-soft to-lila",
  "bg-gradient-to-br from-aqua via-aqua-soft to-lila",
];

function ExternalIcon({ className = "" }: { className?: string }) {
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
      <path d="M7 5h8v8" />
      <path d="M15 5 6 14" />
    </svg>
  );
}

function DemoPreview({ title, niche }: { title: string; niche: string }) {
  return (
    <div className="flex h-full items-center justify-center p-6">
      <div className="w-full max-w-[220px] overflow-hidden rounded-xl bg-white shadow-[0_18px_40px_-18px_rgba(46,31,94,0.45)]">
        <div className="flex items-center gap-1.5 border-b border-morado/10 px-3 py-2">
          <span className="h-1.5 w-1.5 rounded-full bg-rosa" />
          <span className="h-1.5 w-1.5 rounded-full bg-aqua" />
          <span className="h-1.5 w-1.5 rounded-full bg-morado/20" />
        </div>
        <div className="px-4 py-5">
          <p className="font-display text-base font-semibold leading-tight text-morado">
            {title}
          </p>
          <p className="mt-0.5 text-[10px] text-morado-soft">{niche}</p>
          <span className="mt-3 inline-flex rounded-full bg-aqua px-2.5 py-1 text-[10px] font-semibold text-morado">
            Agendar por WhatsApp
          </span>
        </div>
      </div>
    </div>
  );
}

function DemoCard({ demo, tone }: { demo: Demo; tone: string }) {
  const href = demo.isLive && demo.url ? demo.url : undefined;
  const hasDesktop = Boolean(demo.images?.desktop);
  const isActive = Boolean(href);

  const body = (
    <>
      <div className={`relative aspect-[16/10] shrink-0 overflow-hidden ${tone}`}>
        {hasDesktop ? (
          <Image
            src={demo.images!.desktop!}
            alt=""
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="origin-top scale-[1.06] object-cover object-top transition-transform duration-[7000ms] ease-out group-hover:-translate-y-[6%] motion-reduce:scale-100 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
          />
        ) : (
          <DemoPreview title={demo.title} niche={demo.niche} />
        )}

        {demo.images?.mobile ? (
          <div className="pointer-events-none absolute bottom-3 right-3 z-10 w-[22%] overflow-hidden rounded-xl border-[3px] border-brand bg-surface shadow-lg ring-1 ring-black/10">
            <div className="relative aspect-[9/19]">
              <Image
                src={demo.images.mobile}
                alt=""
                fill
                sizes="120px"
                className="object-cover object-top"
              />
            </div>
          </div>
        ) : null}

        <span className="absolute bottom-3 left-3 z-10 rounded-full bg-surface/90 px-2.5 py-1 text-[10px] font-semibold text-ink ring-1 ring-line backdrop-blur">
          Demo
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-semibold text-ink">
          {demo.title}
        </h3>
        <p className="mt-0.5 text-sm text-muted">{demo.niche}</p>

        <ul className="mt-3 flex flex-wrap gap-1.5">
          {demo.includes.map((item) => (
            <li
              key={item}
              className="rounded-full bg-highlight-soft px-2.5 py-1 text-[11px] font-medium text-ink"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-1 items-end">
          {href ? (
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-brand shadow-[var(--shadow-button)] transition duration-200 group-hover:bg-aqua-strong">
              Ver demo
              <ExternalIcon className="h-4 w-4" />
            </span>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-muted">
              <span
                className="h-1.5 w-1.5 rounded-full bg-muted/50"
                aria-hidden="true"
              />
              En preparación
            </span>
          )}
        </div>
      </div>
    </>
  );

  return (
    <GradientCard
      active={isActive}
      className={
        isActive
          ? "shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] motion-reduce:hover:translate-y-0"
          : ""
      }
    >
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ver demo de ${demo.title}`}
          className="flex flex-1 flex-col"
        >
          {body}
        </a>
      ) : (
        <div className="flex flex-1 flex-col">{body}</div>
      )}
    </GradientCard>
  );
}

export function Demos() {
  return (
    <section
      id="demos"
      aria-labelledby="demos-title"
      className="scroll-mt-6 border-y border-line bg-surface/60 px-6 py-16 sm:px-8 md:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="demos-title"
          eyebrow="Demos"
          title="Así se ve tu negocio en línea."
          description="Tres demos para que te des una idea de cómo podría verse tu negocio."
          dotTone="rosa"
        />

        <div className="mt-8 grid gap-10 md:grid-cols-3">
          {site.demos.map((demo, index) => (
            <DemoCard
              key={demo.title}
              demo={demo}
              tone={tones[index % tones.length]}
            />
          ))}
        </div>

        <p className="mt-8 text-sm text-muted">
          Las tarjetas son demos de diseño, no negocios reales.
        </p>
      </div>
    </section>
  );
}
