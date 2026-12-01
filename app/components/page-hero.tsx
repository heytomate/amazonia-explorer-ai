export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return <header className="sky-deep page-hero">
    <div className="shell">
      <p className="eyebrow rounded-badge inline-block border border-white/40 bg-white/10 px-4 py-1.5">{eyebrow}</p>
      <h1 className="editorial-title mt-5">{title}</h1>
      {children && <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{children}</p>}
    </div>
  </header>;
}
