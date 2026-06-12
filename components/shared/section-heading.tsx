type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignment} ${className ?? ""}`}>
      {eyebrow ? (
        <div
          className={`flex items-center gap-3 ${
            align === "center" ? "justify-center" : "justify-start"
          }`}
        >
          <span className="h-px w-10 bg-[var(--color-clay)]" />
          <p className="font-[var(--font-accent)] text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-clay)]">
            {eyebrow}
          </p>
        </div>
      ) : null}
      <h2 className="font-[var(--font-heading)] text-3xl leading-tight text-[var(--color-charcoal)] sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-7 text-[var(--color-muted)]">{description}</p>
      ) : null}
    </div>
  );
}
