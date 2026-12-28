import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'NORI — Contemporary Japanese',
  description: 'Fine dining Japanese restaurant in Mayfair, London. Omakase, sushi, and seasonal kaiseki.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `html body main h2, html body h2 { color: #f5f5f5 !important; -webkit-text-fill-color: #f5f5f5 !important } html body section:has([aria-expanded]), html body [role=tablist] { color: #e5e5e5 }` }} />
      {children}
    </>
  )
}
