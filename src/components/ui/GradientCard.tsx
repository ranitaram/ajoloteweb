import type { ReactNode } from "react";

type GradientCardProps = {
  children: ReactNode;
  /** `true` para demos en vivo: activa el brillo y la animación al hover. */
  active?: boolean;
  className?: string;
};

/**
 * Tarjeta con borde de gradiente animado (CSS puro, sin dependencias).
 * Server component: la animación y el hover viven en `globals.css`.
 */
export function GradientCard({
  children,
  active = true,
  className = "",
}: GradientCardProps) {
  return (
    <div
      className={`gradient-card group relative flex flex-col rounded-[23px] p-[3px] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-ink ${
        active ? "gradient-card-animate" : ""
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className={`gradient-card-gradient pointer-events-none absolute inset-0 z-0 rounded-[22px] blur-xl transition-opacity duration-500 ${
          active
            ? "opacity-60 group-hover:opacity-100 group-focus-within:opacity-100"
            : "opacity-40"
        }`}
      />
      <div
        aria-hidden="true"
        className={`gradient-card-gradient pointer-events-none absolute inset-0 z-0 rounded-[22px] ${
          active ? "opacity-90" : "opacity-40"
        }`}
      />
      <div className="relative z-10 flex flex-1 flex-col overflow-hidden rounded-[20px] bg-surface">
        {children}
      </div>
    </div>
  );
}
