import Link from 'next/link'
import { HeroUnits } from '@/components/HeroUnits'
import { MARKETS, SITE, THESIS } from '@/content/site'

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>{SITE.message}</h1>
        <p className="lead">{SITE.subtitle}</p>
        <HeroUnits />
      </section>
      <section className="split" aria-labelledby="tesis">
        <h2 id="tesis">Tesis</h2>
        <div className="prose">
          <p>{THESIS.problem}</p>
          <p>{THESIS.proposal}</p>
          <Link className="more" href="/tesis">
            Leer la tesis y sus límites
          </Link>
        </div>
      </section>
      <section className="split" aria-labelledby="mercados">
        <h2 id="mercados">Mercados de la primera etapa</h2>
        <ul className="markets">
          {MARKETS.map((market) => (
            <li key={market}>{market}</li>
          ))}
        </ul>
      </section>
    </>
  )
}
