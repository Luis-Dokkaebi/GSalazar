import type { Metadata } from 'next'
import { UnitPage } from '@/components/UnitPage'
import { BITINVESTMENT } from '@/content/site'

export const metadata: Metadata = {
  title: BITINVESTMENT.name,
  description: BITINVESTMENT.summary,
}

export default function Bitinvestment() {
  return (
    <UnitPage unit={BITINVESTMENT}>
      <figure className="formula">
        <p role="math" aria-label="VaR alfa de L es el ínfimo de los l reales tales que la probabilidad de que L sea mayor que l es menor o igual que uno menos alfa">
          VaR<sub><i>α</i></sub>(<i>L</i>) = inf {'{'} <i>ℓ</i> ∈ ℝ : P(<i>L</i> &gt; <i>ℓ</i>) ≤ 1 − <i>α</i> {'}'}
        </p>
        <figcaption>
          Valor en riesgo: definición estándar de la literatura, no un resultado de OLLÍN.
        </figcaption>
      </figure>
      <section className="split dark" aria-labelledby="aviso">
        <h2 id="aviso">Sin garantía de rendimientos</h2>
        <p className="statement">
          BITINVESTMENT investiga capital y riesgo. No garantiza rendimientos ni ofrece acceso a
          estrategias privadas de terceros.
        </p>
      </section>
    </UnitPage>
  )
}
