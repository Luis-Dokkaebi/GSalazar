import { defineConfig } from '@playwright/test'

const PORT = 4173

/** Tests the static export: run `npm run build` first. */
export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  use: { baseURL: `http://localhost:${PORT}` },
  webServer: { command: 'node e2e/server.mjs', port: PORT, reuseExistingServer: false },
})
