import type { Arm } from '@/content/site'

/** Distance from the glyph's centre to the end of its arms, in viewBox units. */
const COMPACT_REACH = 220
const CENTER = 260
const INLAY_INSET = 5

const paths = (reach: number) => {
  const left = CENTER - reach
  const right = CENTER + reach
  return {
    // Two bands that bulge past each other, as in the day sign "ollin".
    west: `M${left} 60H190L330 200V320L190 460H${left}`,
    east: `M${right} 60H330L190 200V320L330 460H${right}`,
    // Slightly shorter than its band, which leaves the arm ends closed.
    eastInlay: `M${right - INLAY_INSET} 60H330L190 200V320L330 460H${right - INLAY_INSET}`,
    // Lower half redrawn on top so that the bands interlace instead of stacking.
    eastOver: `M190 200V320L330 460H${right}`,
    eastOverInlay: `M190 200V320L330 460H${right - INLAY_INSET}`,
    arms: {
      nw: `M${left} 60H190L225 95`,
      ne: `M${right} 60H330L295 95`,
      sw: `M${left} 460H190L225 425`,
      se: `M${right} 460H330L295 425`,
    } satisfies Record<Arm, string>,
  }
}

type Props = {
  readonly reach?: number
  readonly activeArm?: Arm
  readonly className?: string
}

export function OllinGlyph({ reach = COMPACT_REACH, activeArm, className = '' }: Props) {
  const { west, east, eastInlay, eastOver, eastOverInlay, arms } = paths(reach)
  return (
    <svg
      className={`glyph ${className}`}
      viewBox={`${CENTER - reach} 30 ${reach * 2} 460`}
      aria-hidden="true"
      focusable="false"
    >
      <path className="glyph-band" d={east} />
      <path className="glyph-inlay" d={eastInlay} />
      <path className="glyph-gap" d="M205 75L315 185" />
      <path className="glyph-band" d={west} />
      <path className="glyph-gap" d="M205 335L315 445" />
      <path className="glyph-band" d={eastOver} />
      <path className="glyph-inlay" d={eastOverInlay} />
      {(Object.keys(arms) as Arm[]).map((arm) => (
        <path
          key={arm}
          className="glyph-arm"
          data-arm={arm}
          data-active={arm === activeArm || undefined}
          d={arms[arm]}
        />
      ))}
      <circle className="glyph-eye" cx={CENTER} cy={CENTER} r="30" />
    </svg>
  )
}
