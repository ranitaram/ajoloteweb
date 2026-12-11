import { WhatsAppIcon } from "@/components/WhatsAppButton";

type IconProps = { className?: string };

function ProfileIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 10.5V20h16v-9.5" />
      <path d="M3 10.5 4.5 4h15L21 10.5" />
      <path d="M3.5 10.5a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0" />
      <path d="M9.5 20v-5h5v5" />
    </svg>
  );
}

function StarIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3.5l2.7 5.47 6.03.88-4.36 4.25 1.03 6L12 17.3l-5.4 2.82 1.03-6L3.27 9.85l6.03-.88L12 3.5Z" />
    </svg>
  );
}

function GlobeIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17" />
      <path d="M12 3.5c2.4 2.4 2.4 14.6 0 17" />
      <path d="M12 3.5c-2.4 2.4-2.4 14.6 0 17" />
    </svg>
  );
}

const items = [
  { label: "Perfil de Google", Icon: ProfileIcon, tone: "bg-aqua-soft" },
  { label: "Sistema de reseñas", Icon: StarIcon, tone: "bg-rosa-soft" },
  { label: "WhatsApp", Icon: WhatsAppIcon, tone: "bg-aqua-soft" },
  { label: "Página web", Icon: GlobeIcon, tone: "bg-rosa-soft" },
];

/** Franja con las cuatro piezas del paquete, debajo del hero. */
export function FeatureStrip() {
  return (
    <section
      aria-label="Lo que incluye el paquete"
      className="border-y border-line bg-surface/60"
    >
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-5 px-5 py-7 sm:grid-cols-4 sm:px-6">
        {items.map(({ label, Icon, tone }) => (
          <li key={label} className="flex items-center gap-3">
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-morado ${tone}`}
            >
              <Icon className="h-5 w-5" />
            </span>
            <span className="text-sm font-semibold text-ink">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
