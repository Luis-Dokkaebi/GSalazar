/**
 * Single source for every claim on the site.
 * Wording comes from the OLLÍN master context document. Anything the document
 * leaves out (further markets, startup names, contact details) stays out here.
 */

export const STATUSES = {
  implementada: {
    label: 'Implementada',
    definition: 'Funciona y existe evidencia que lo demuestra.',
  },
  prototipo: {
    label: 'Prototipo',
    definition: 'Existe una versión de prueba, todavía sin validar en operación.',
  },
  hipotesis: {
    label: 'Hipótesis',
    definition: 'Idea formulada que la investigación debe confirmar o descartar.',
  },
  objetivo: {
    label: 'Objetivo',
    definition: 'Capacidad que OLLÍN se propone desarrollar.',
  },
} as const

export type Status = keyof typeof STATUSES

export type Capability = { readonly name: string; readonly status: Status }

export type Arm = 'nw' | 'ne' | 'sw' | 'se'

export type Unit = {
  readonly slug: string
  readonly name: string
  readonly summary: string
  readonly arm: Arm
  readonly areas: readonly Capability[]
}

/** Every area starts as "objetivo". Raise a status only with evidence. */
const asObjectives = (names: readonly string[]): readonly Capability[] =>
  names.map((name) => ({ name, status: 'objetivo' }))

export const SITE = {
  name: 'OLLÍN',
  message: 'OLLÍN construye inteligencia para conectar empresas, operaciones, infraestructura y capital.',
  subtitle:
    'Convertimos complejidad empresarial en sistemas inteligentes, coordinados, medibles y auditables.',
} as const

export const THESIS = {
  problem:
    'Las organizaciones operan con información fragmentada, documentos dispersos, procesos manuales, sistemas desconectados y decisiones que dependen de conocimiento distribuido entre personas y departamentos.',
  proposal:
    'OLLÍN propone investigar y desarrollar infraestructura de inteligencia que permita interpretar esa complejidad, coordinar agentes especializados, conectar procesos y mejorar procedimientos con evidencia.',
  openProblems: [
    'Autonomía completa',
    'Autoevolución segura',
    'Comprensión semántica general',
  ],
} as const

export const KIILONOVA: Unit = {
  slug: 'kiilonova',
  name: 'KIILONOVA',
  summary: 'Arquitectura de agentes autoevolutivos semánticos recursivos.',
  arm: 'nw',
  areas: asObjectives([
    'Semantic Core',
    'Recursive Engine',
    'Agent Orchestration',
    'Epistemic Memory',
    'Agent Genome',
    'Proof Engine',
    'Evolution Lab',
    'Causal Memory',
    'Agent Auditor',
    'Human-in-the-loop Governance',
  ]),
}

export const KIILONOVA_CYCLE = [
  'Interpretar',
  'Estructurar',
  'Relacionar',
  'Planificar',
  'Ejecutar bajo permisos',
  'Verificar',
  'Aprender',
  'Versionar',
] as const

export const PAY_MEX: Unit = {
  slug: 'pay-mex',
  name: 'PAY MEX',
  summary: 'Infraestructura de operaciones económicas y comerciales.',
  arm: 'ne',
  areas: asObjectives([
    'Pagos y tesorería',
    'Comercio México–Asia',
    'Compras y proveedores',
    'Importaciones y exportaciones',
    'Documentación y expedientes',
    'Conciliaciones',
    'Cobranza',
    'Contratos',
    'Obligaciones fiscales, administrativas y aduanales',
    'Coordinación logística',
  ]),
}

export const BITINVESTMENT: Unit = {
  slug: 'bitinvestment',
  name: 'BITINVESTMENT',
  summary: 'Investigación cuantitativa, análisis de capital y riesgo.',
  arm: 'sw',
  areas: asObjectives([
    'Investigación matemática',
    'Modelos probabilísticos',
    'Simulación',
    'Análisis de portafolios',
    'Backtesting',
    'Gestión de riesgo',
    'Análisis de liquidez',
    'Reproducibilidad',
  ]),
}

export const GRUPO_SALAZAR: Unit = {
  slug: 'grupo-salazar',
  name: 'GRUPO SALAZAR',
  summary: 'Tesis de creación de empresas y productos sectoriales.',
  arm: 'se',
  areas: [],
}

export const PROPOSED_STARTUPS = 33

export const UNITS: readonly Unit[] = [KIILONOVA, PAY_MEX, BITINVESTMENT, GRUPO_SALAZAR]

export const MARKETS = ['Constructoras y EPC', 'Refinerías y petroquímica'] as const

export const NAV = [
  { href: '/tesis', label: 'Tesis' },
  { href: '/kiilonova', label: 'Kiilonova' },
  { href: '/pay-mex', label: 'Pay Mex' },
  { href: '/bitinvestment', label: 'Bitinvestment' },
  { href: '/grupo-salazar', label: 'Grupo Salazar' },
  { href: '/mercados', label: 'Mercados' },
  { href: '/estado', label: 'Estado' },
] as const

export const areasWithStatus = (units: readonly Unit[], status: Status) =>
  units
    .map((unit) => ({ unit, areas: unit.areas.filter((area) => area.status === status) }))
    .filter(({ areas }) => areas.length > 0)
