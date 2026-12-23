'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV, SITE } from '@/content/site'
import { OllinGlyph } from './OllinGlyph'

function NavLinks({ pathname }: { readonly pathname: string }) {
  return (
    <ul>
      {NAV.map(({ href, label }) => (
        <li key={href}>
          <Link href={href} aria-current={pathname === href ? 'page' : undefined}>
            {label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function SiteHeader() {
  const pathname = usePathname()
  return (
    <header className="site-header">
      <Link href="/" className="wordmark" aria-label={`${SITE.name}, inicio`}>
        <OllinGlyph />
        <span>{SITE.name}</span>
      </Link>
      <nav className="nav-wide" aria-label="Principal">
        <NavLinks pathname={pathname} />
      </nav>
      {/* The key closes the menu after each navigation. */}
      <details className="nav-compact" key={pathname}>
        <summary>Menú</summary>
        <nav aria-label="Principal">
          <NavLinks pathname={pathname} />
        </nav>
      </details>
    </header>
  )
}
