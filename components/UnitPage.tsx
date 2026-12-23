import type { ReactNode } from 'react'
import type { Unit } from '@/content/site'
import { OllinGlyph } from './OllinGlyph'
import { StatusTag } from './StatusTag'

type Props = { readonly unit: Unit; readonly children?: ReactNode }

export function UnitPage({ unit, children }: Props) {
  return (
    <>
      <header className="page-head unit-head">
        <div>
          <h1>{unit.name}</h1>
          <p className="lead">{unit.summary}</p>
        </div>
        <OllinGlyph activeArm={unit.arm} />
      </header>
      {children}
      {unit.areas.length > 0 && (
        <section className="split" aria-labelledby="areas">
          <h2 id="areas">Áreas</h2>
          <ul className="areas">
            {unit.areas.map(({ name, status }) => (
              <li key={name}>
                <span>{name}</span>
                <StatusTag status={status} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
