import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Proposta di pilota — PropertyOS + SARA per ImmobilCapital',
  robots: { index: false, follow: false },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
