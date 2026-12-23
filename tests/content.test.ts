import { expect, test } from 'vitest'
import {
  GRUPO_SALAZAR,
  KIILONOVA,
  MARKETS,
  UNITS,
  areasWithStatus,
  type Unit,
} from '@/content/site'

test('gives each unit its own arm of the glyph', () => {
  expect(new Set(UNITS.map(({ arm }) => arm)).size).toBe(4)
})

test('publishes every area as an objective until evidence is provided', () => {
  const statuses = UNITS.flatMap(({ areas }) => areas.map(({ status }) => status))

  expect(statuses).toHaveLength(28)
  expect(new Set(statuses)).toEqual(new Set(['objetivo']))
})

test('lists only the two markets present in the source document', () => {
  expect(MARKETS).toHaveLength(2)
})

test('groups areas by status and drops units without a match', () => {
  const kiilonova: Unit = {
    ...KIILONOVA,
    areas: [
      { name: 'Proof Engine', status: 'prototipo' },
      { name: 'Agent Genome', status: 'objetivo' },
    ],
  }

  const groups = areasWithStatus([kiilonova, GRUPO_SALAZAR], 'prototipo')

  expect(groups).toHaveLength(1)
  expect(groups[0]?.areas.map(({ name }) => name)).toEqual(['Proof Engine'])
})
