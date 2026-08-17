type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="border-b border-ink/10 bg-ivory">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:py-20 md:grid-cols-[0.9fr_1.1fr] md:items-end">
        <div>
          <p className="text-xs font-bold uppercase text-terracotta">{eyebrow}</p>
          <h1 className="text-balance mt-4 font-serif text-5xl font-semibold leading-[1.05] sm:text-6xl">
            {title}
          </h1>
        </div>
        <p className="max-w-2xl text-lg leading-8 text-ink/65 md:pb-2">{description}</p>
      </div>
    </section>
  );
}
