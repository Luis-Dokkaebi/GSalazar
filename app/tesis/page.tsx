import type { Metadata } from 'next'
import Link from 'next/link'
import { THESIS } from '@/content/site'

export const metadata: Metadata = { title: 'Tesis', description: THESIS.proposal }

export default function Tesis() {
  return (
    <>
      <header className="page-head">
        <h1>Tesis</h1>
      </header>
      <section className="split" aria-labelledby="problema">
        <h2 id="problema">El problema</h2>
        <p className="statement">{THESIS.problem}</p>
      </section>
      <section className="split" aria-labelledby="propuesta">
        <h2 id="propuesta">La propuesta</h2>
        <p className="statement">{THESIS.proposal}</p>
      </section>
      <section className="split dark" aria-labelledby="limites">
        <h2 id="limites">Lo que no está resuelto</h2>
        <div>
          <ul className="open-problems">
            {THESIS.openProblems.map((problem) => (
              <li key={problem}>{problem}</li>
            ))}
          </ul>
          <p>
            Son problemas abiertos. Por eso cada capacidad se publica como implementada, prototipo,
            hipótesis u objetivo.
          </p>
          <Link className="more" href="/estado">
            Ver el estado de cada capacidad
          </Link>
        </div>
      </section>
    </>
  )
}
