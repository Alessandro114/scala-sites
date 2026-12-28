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
        <details className="md:hidden relative order-last">
          <summary aria-label="Menu" className="flex min-h-[44px] min-w-[44px] items-center justify-center cursor-pointer list-none text-2xl text-gray-800">≡</summary>
          <nav aria-label="Sections" className="absolute right-0 top-full z-50 w-48 rounded-lg border border-gray-200 bg-white p-2 shadow-lg">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="flex min-h-[44px] items-center px-2 text-sm font-semibold text-gray-800">{l.label}</a>
            ))}
          </nav>
        </details>
        <a href={cta.href} className="inline-flex min-h-[44px] items-center rounded-lg px-4 text-sm font-semibold text-white whitespace-nowrap" style={{ background: color }}>{cta.label}</a>
      </div>
    </header>
  )
}
