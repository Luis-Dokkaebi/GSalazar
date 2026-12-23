import Link from 'next/link'
import { UNITS } from '@/content/site'
import { OllinGlyph } from './OllinGlyph'

/** Long enough for the arms to reach both page margins on wide screens. */
const HERO_REACH = 760

export function HeroUnits() {
  return (
    <nav className="hero-units" aria-label="Unidades estratégicas">
      <OllinGlyph reach={HERO_REACH} className="glyph-wide" />
      <OllinGlyph className="glyph-narrow" />
      <ul>
        {UNITS.map(({ slug, name, summary, arm }) => (
          <li key={slug} data-arm={arm}>
            <Link href={`/${slug}`}>
              <strong>{name}</strong>
              <span>{summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
