import type { NextConfig } from 'next'

const config: NextConfig = {
  output: 'export',
  // Keeps the build scoped to this repository when a parent folder has a lockfile.
  turbopack: { root: import.meta.dirname },
}

export default config
