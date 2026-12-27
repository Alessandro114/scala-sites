'use client'

import { usePathname } from 'next/navigation'
import pages from './contrast-pages.json'

/** Per-template contrast corrections (public/contrast/<slug>.css), generated from an axe audit. */
export function ContrastFix() {
  const slug = (usePathname() || '').slice(1)
  if (!(pages as string[]).includes(slug)) return null
  return <link rel="stylesheet" href={`/contrast/${slug}.css`} />
}
