import type { Metadata } from 'next'
import { UnitPage } from '@/components/UnitPage'
import { KIILONOVA, KIILONOVA_CYCLE } from '@/content/site'

export const metadata: Metadata = { title: KIILONOVA.name, description: KIILONOVA.summary }

export default function Kiilonova() {
  return (
    <UnitPage unit={KIILONOVA}>
      <section className="cycle-section" aria-labelledby="ciclo">
        <h2 id="ciclo">Ciclo</h2>
        <ol className="cycle">
          {KIILONOVA_CYCLE.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
    </UnitPage>
  )
}
