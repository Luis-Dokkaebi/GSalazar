import type { Metadata } from 'next'
import Link from 'next/link'
import { StatusTag } from '@/components/StatusTag'
import { PROPOSED_STARTUPS, STATUSES, UNITS, areasWithStatus, type Status } from '@/content/site'

export const metadata: Metadata = {
  title: 'Estado',
  description: 'Estado de desarrollo de cada capacidad de OLLÍN.',
}

function StatusRow({ status }: { readonly status: Status }) {
  const groups = areasWithStatus(UNITS, status)
  return (
    <section className="split" aria-labelledby={status}>
      <div>
        <h2 id={status}>
          <StatusTag status={status} />
        </h2>
        <p className="definition">{STATUSES[status].definition}</p>
      </div>
      {groups.length === 0 ? (
        <p className="none">Ninguna capacidad publicada en esta categoría.</p>
      ) : (
        <div className="status-groups">
          {groups.map(({ unit, areas }) => (
            <div key={unit.slug}>
              <h3>
                <Link href={`/${unit.slug}`}>{unit.name}</Link>
              </h3>
              <ul>
                {areas.map(({ name }) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default function Estado() {
  return (
    <>
      <header className="page-head">
        <h1>Estado de las capacidades</h1>
        <p className="lead">Cada capacidad pertenece a una sola categoría.</p>
      </header>
      {(Object.keys(STATUSES) as Status[]).map((status) => (
        <StatusRow key={status} status={status} />
      ))}
      <p className="aside-note">
        Las {PROPOSED_STARTUPS} oportunidades de <Link href="/grupo-salazar">Grupo Salazar</Link> son
        propuestas y no aparecen en esta lista.
      </p>
    </>
  )
}
