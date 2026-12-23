import type { Metadata } from 'next'
import { UnitPage } from '@/components/UnitPage'
import { GRUPO_SALAZAR, PROPOSED_STARTUPS } from '@/content/site'

export const metadata: Metadata = {
  title: GRUPO_SALAZAR.name,
  description: GRUPO_SALAZAR.summary,
}

export default function GrupoSalazar() {
  return (
    <UnitPage unit={GRUPO_SALAZAR}>
      <section className="split" aria-labelledby="oportunidades">
        <h2 id="oportunidades">{PROPOSED_STARTUPS} oportunidades propuestas</h2>
        <div>
          <div className="plots" aria-hidden="true">
            {Array.from({ length: PROPOSED_STARTUPS }, (_, index) => (
              <span key={index} />
            ))}
          </div>
          <p className="statement">
            Son propuestas de empresas y productos sectoriales. No son compañías en operación.
          </p>
        </div>
      </section>
    </UnitPage>
  )
}
