import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test, vi } from 'vitest'
import Bitinvestment from '@/app/bitinvestment/page'
import Estado from '@/app/estado/page'
import GrupoSalazar from '@/app/grupo-salazar/page'
import Kiilonova from '@/app/kiilonova/page'
import Mercados from '@/app/mercados/page'
import NotFound from '@/app/not-found'
import Home from '@/app/page'
import PayMex from '@/app/pay-mex/page'
import Tesis from '@/app/tesis/page'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { KIILONOVA_CYCLE, SITE, THESIS, UNITS } from '@/content/site'

vi.mock('next/navigation', () => ({ usePathname: () => '/kiilonova' }))

const html = (element: ReactElement) => renderToStaticMarkup(element)

test.each([
  ['home', <Home />],
  ['tesis', <Tesis />],
  ['kiilonova', <Kiilonova />],
  ['pay-mex', <PayMex />],
  ['bitinvestment', <Bitinvestment />],
  ['grupo-salazar', <GrupoSalazar />],
  ['mercados', <Mercados />],
  ['estado', <Estado />],
  ['not-found', <NotFound />],
])('%s has exactly one h1', (_, page) => {
  expect(html(page).match(/<h1/g)).toHaveLength(1)
})

test('home shows the central message and links to every unit', () => {
  const home = html(<Home />)

  expect(home).toContain(SITE.message)
  for (const { slug } of UNITS) expect(home).toContain(`href="/${slug}"`)
})

test('tesis names every open problem', () => {
  const page = html(<Tesis />)

  for (const problem of THESIS.openProblems) expect(page).toContain(problem)
})

test('kiilonova shows the cycle in order', () => {
  const page = html(<Kiilonova />)
  const positions = KIILONOVA_CYCLE.map((step) => page.indexOf(`<li>${step}</li>`))

  expect(positions).not.toContain(-1)
  expect(positions).toEqual([...positions].sort((a, b) => a - b))
})

test('bitinvestment disclaims returns', () => {
  expect(html(<Bitinvestment />)).toContain('No garantiza rendimientos')
})

test('grupo salazar presents the startups as proposals', () => {
  const page = html(<GrupoSalazar />)

  expect(page).toContain('33 oportunidades propuestas')
  expect(page).toContain('No son compañías en operación')
})

test('estado explains categories without capabilities', () => {
  expect(html(<Estado />).match(/Ninguna capacidad publicada/g)).toHaveLength(3)
})

test('header marks the current page', () => {
  expect(html(<SiteHeader />).match(/aria-current="page"/g)).toHaveLength(2)
})

test('footer links to the capability status page', () => {
  expect(html(<SiteFooter />)).toContain('href="/estado"')
})
