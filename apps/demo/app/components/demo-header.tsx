/** Header shared by the demo templates that had none: name, anchor links and one call to action. */
export function DemoHeader({ name, links, cta, color = '#0b1120' }: { name: string; links: { label: string; href: string }[]; cta: { label: string; href: string }; color?: string }) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 px-4 py-2">
        <a href="#top" className="inline-flex min-h-[44px] items-center text-base font-bold leading-tight" style={{ color }}>{name}</a>
        <nav aria-label="Sections" className="hidden md:flex gap-6">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="inline-flex min-h-[44px] items-center text-sm font-semibold text-gray-800 hover:underline">{l.label}</a>
          ))}
        </nav>
        <a href={cta.href} className="inline-flex min-h-[44px] items-center rounded-lg px-4 text-sm font-semibold text-white whitespace-nowrap" style={{ background: color }}>{cta.label}</a>
      </div>
    </header>
  )
}
