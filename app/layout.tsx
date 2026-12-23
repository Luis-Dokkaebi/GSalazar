import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource/stix-two-text/400.css'
import '@fontsource/stix-two-text/400-italic.css'
import './globals.css'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { SITE } from '@/content/site'

export const metadata: Metadata = {
  metadataBase: new URL('https://gsalazar.vercel.app'),
  title: { default: SITE.name, template: `%s · ${SITE.name}` },
  description: SITE.subtitle,
  openGraph: { siteName: SITE.name, locale: 'es_MX', type: 'website' },
}

export const viewport: Viewport = { themeColor: '#E9ECEA' }

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html lang="es-MX">
      <body>
        <a className="skip" href="#contenido">
          Ir al contenido
        </a>
        <SiteHeader />
        <main id="contenido">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}
