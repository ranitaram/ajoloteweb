import type { ReactNode } from "react";
import { WhatsAppIcon } from "@/components/WhatsAppButton";

type PhoneMockupProps = {
  businessName: string;
  category: string;
  city: string;
};

function Star({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M10 1.6l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.19l-4.94 2.62.94-5.5-4-3.9 5.53-.8L10 1.6Z" />
    </svg>
  );
}

function PhoneCallIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 4h3l1.6 4-2 1.4a12 12 0 0 0 5 5L14 12.4 18 14v3a2 2 0 0 1-2 2A13 13 0 0 1 4 6a2 2 0 0 1 1-2Z" />
    </svg>
  );
}

function DirectionsIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3l8 8-8 8-8-8 8-8Z" />
      <path d="M9.5 13v-2.5h4.5" />
      <path d="M12.5 9l1.5 1.5-1.5 1.5" />
    </svg>
  );
}

function GlobeIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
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

function ActionButton({
  icon,
  label,
  highlight = false,
}: {
  icon: ReactNode;
  label: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-full text-morado ${
          highlight ? "bg-aqua" : "bg-aqua-soft"
        }`}
      >
        {icon}
      </span>
      <span className="text-[8px] font-medium leading-none text-morado-soft">
        {label}
      </span>
    </div>
  );
}

/**
 * Ficha de Google Maps de un negocio de ejemplo, dentro de un teléfono.
 * Es un placeholder de diseño (no es una captura real ni un negocio real).
 */
export function PhoneMockup({ businessName, category, city }: PhoneMockupProps) {
  return (
    <div className="relative mx-auto w-[248px] sm:w-[288px]">
      <div className="relative rounded-[2.6rem] border-[7px] border-brand bg-brand p-1.5 shadow-[var(--shadow-phone)]">
        <span className="absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-surface px-3 py-1 text-[10px] font-semibold text-ink shadow-md ring-1 ring-highlight/40">
          Ejemplo de diseño
        </span>

        <div
          className="overflow-hidden rounded-[2.05rem] bg-white"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between px-4 pt-3 text-[10px] font-medium text-morado/50">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-morado/30" />
              <span className="h-1.5 w-1.5 rounded-full bg-morado/30" />
              <span className="h-1.5 w-1.5 rounded-full bg-morado/30" />
            </span>
          </div>

          <div className="px-3.5 pb-4 pt-2">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate font-display text-[15px] font-semibold leading-tight text-morado">
                  {businessName}
                </p>
                <p className="text-[10px] text-morado-soft">{category}</p>
                <p className="text-[9px] text-morado/50">{city}</p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-rosa to-aqua text-[13px] font-bold text-morado">
                {businessName.charAt(0)}
              </span>
            </div>

            <div className="mt-1.5 flex items-center gap-1">
              <span className="flex text-rating">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-2.5 w-2.5" />
                ))}
              </span>
              <span className="text-[10px] font-semibold text-morado">4.8</span>
              <span className="text-[9px] text-morado-soft">(32 reseñas)</span>
            </div>

            <p className="mt-1 text-[9px]">
              <span className="font-semibold text-open">Abierto</span>
              <span className="text-morado/40"> · Cierra a las 7:00 p. m.</span>
            </p>

            <div className="mt-2.5 grid grid-cols-4 gap-1">
              <ActionButton
                icon={<PhoneCallIcon className="h-4 w-4" />}
                label="Llamar"
              />
              <ActionButton
                icon={<WhatsAppIcon className="h-4 w-4" />}
                label="WhatsApp"
                highlight
              />
              <ActionButton
                icon={<DirectionsIcon className="h-4 w-4" />}
                label="Cómo llegar"
              />
              <ActionButton
                icon={<GlobeIcon className="h-4 w-4" />}
                label="Sitio web"
              />
            </div>

            <div className="mt-3 grid grid-cols-4 gap-1">
              <span className="aspect-square rounded-md bg-gradient-to-br from-rosa to-rosa-soft" />
              <span className="aspect-square rounded-md bg-gradient-to-br from-aqua to-aqua-soft" />
              <span className="aspect-square rounded-md bg-gradient-to-br from-rosa-soft to-aqua-soft" />
              <span className="aspect-square rounded-md bg-gradient-to-br from-aqua-soft to-rosa" />
            </div>

            <div className="mt-3 rounded-xl bg-lila/80 p-2.5">
              <div className="flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-rosa text-[9px] font-bold text-morado">
                  M
                </span>
                <span className="text-[9px] font-semibold text-morado">
                  María G.
                </span>
                <span className="flex text-rating">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-2 w-2" />
                  ))}
                </span>
              </div>
              <p className="mt-1 text-[9px] leading-snug text-morado-soft">
                Excelente atención, quedé encantada con mi corte.
              </p>
              <p className="mt-0.5 text-[8px] text-morado/40">
                Reseña de ejemplo
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
