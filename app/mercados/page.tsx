import type { Metadata } from 'next'
import { MARKETS } from '@/content/site'

export const metadata: Metadata = {
  title: 'Mercados',
  description: `Mercados prioritarios de la primera etapa: ${MARKETS.join('; ')}.`,
}

export default function Mercados() {
  return (
    <>
      <header className="page-head">
        <h1>Mercados prioritarios</h1>
      </header>
      <section className="split" aria-labelledby="primera-etapa">
        <h2 id="primera-etapa">Primera etapa</h2>
        <ol className="markets">
          {MARKETS.map((market) => (
            <li key={market}>{market}</li>
          ))}
        </ol>
      </section>
    </>
  )
}
