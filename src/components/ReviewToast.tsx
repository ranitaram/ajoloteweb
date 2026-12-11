type ReviewToastProps = {
  className?: string;
};

function Stars() {
  return (
    <span className="flex text-rating" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, index) => (
        <svg key={index} viewBox="0 0 20 20" className="h-3 w-3" fill="currentColor">
          <path d="M10 1.6l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.19l-4.94 2.62.94-5.5-4-3.9 5.53-.8L10 1.6Z" />
        </svg>
      ))}
    </span>
  );
}

/** Notificación flotante de ejemplo junto al teléfono. */
export function ReviewToast({ className = "" }: ReviewToastProps) {
  return (
    <div
      className={`relative w-full max-w-[230px] rounded-2xl border border-line bg-surface p-3 shadow-[var(--shadow-card)] ${className}`}
    >
      <span className="absolute -top-2 right-3 rounded-full bg-ink px-2 py-0.5 text-[9px] font-semibold text-page">
        Ejemplo
      </span>
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-highlight-soft text-ink">
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor" aria-hidden="true">
            <path d="M10 1.6l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.19l-4.94 2.62.94-5.5-4-3.9 5.53-.8L10 1.6Z" />
          </svg>
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold text-ink">Nueva reseña</p>
          <Stars />
        </div>
      </div>
      <p className="mt-2 text-[11px] leading-snug text-muted">
        Quedé encantada, súper atentas.
      </p>
    </div>
  );
}
