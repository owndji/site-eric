import { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  invert?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  invert = false
}: SectionHeadingProps) {
  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
      <div className="max-w-3xl">
        <p className={`text-xs font-bold uppercase ${invert ? "text-gold" : "text-terracotta"}`}>
          {eyebrow}
        </p>
        <h2
          className={`text-balance mt-3 font-serif text-4xl font-semibold leading-tight sm:text-5xl ${
            invert ? "text-warm" : "text-ink"
          }`}
        >
          {title}
        </h2>
        {description ? (
          <p className={`mt-4 max-w-2xl text-base leading-7 ${invert ? "text-warm/70" : "text-ink/65"}`}>
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  );
}
