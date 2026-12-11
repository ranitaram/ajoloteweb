type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  dotTone?: "aqua" | "rosa";
  className?: string;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  dotTone = "aqua",
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 text-xs font-semibold text-ink">
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            dotTone === "rosa" ? "bg-highlight" : "bg-accent"
          }`}
          aria-hidden="true"
        />
        {eyebrow}
      </span>
      <h2
        id={id}
        className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-lg leading-relaxed text-muted">{description}</p>
      ) : null}
    </div>
  );
}
