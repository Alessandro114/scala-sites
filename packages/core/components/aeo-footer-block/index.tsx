/**
 * AeoFooterBlock: demo notice, link to the plans page and "Last updated" stamp.
 * Rendered by the shared Footer on every template.
 */

interface AeoFooterBlockProps {
  /** Kept for callers that pass it. */
  accentColor?: string
  /** Last-updated date label. Defaults to "August 2026". */
  lastUpdatedLabel?: string
}

export function AeoFooterBlock({ lastUpdatedLabel = 'August 2026' }: AeoFooterBlockProps) {
  return (
    <>
      {/* ── DEMO NOTICE + CTA ── */}
      <section className="bg-white py-12 px-6 text-center" aria-label="About this demo">
        <p className="text-sm text-gray-600 max-w-xl mx-auto mb-6">
          This is a demo template: business names, people, reviews, prices and figures are sample data.
        </p>
        <a
          href="/pricing"
          className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-lg text-sm font-semibold text-white bg-gray-900 hover:bg-gray-700 transition-colors"
        >
          See plans and prices
        </a>
      </section>

      {/* ── LAST UPDATED STAMP ── */}
      <div
        className="bg-white text-center py-3 px-6 text-xs text-gray-600 border-t border-gray-100"
        aria-label="Content last updated"
      >
        <time dateTime="2026-08-11">
          Last updated: {lastUpdatedLabel}
        </time>
        {' '}·{' '}
        <span>Powered by </span>
        <a
          href="https://get-scala.com"
          className="underline hover:text-gray-600 transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          S.C.A.L.A.
        </a>
      </div>
    </>
  )
}
