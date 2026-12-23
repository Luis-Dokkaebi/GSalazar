import Link from 'next/link'
import { NAV, SITE } from '@/content/site'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p className="footer-name">{SITE.name}</p>
      <ul>
        {NAV.map(({ href, label }) => (
          <li key={href}>
            <Link href={href}>{label}</Link>
          </li>
        ))}
      </ul>
      <p className="footer-note">
        Las capacidades se publican con su <Link href="/estado">estado de desarrollo</Link>. OLLÍN no
        garantiza rendimientos.
      </p>
    </footer>
  )
}
