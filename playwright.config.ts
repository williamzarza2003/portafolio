import { defineConfig, devices } from '@playwright/test';

// Las pruebas corren contra el build de producción (npm run build antes).
const PUERTO = 4321;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  reporter: 'list',
  use: { baseURL: `http://localhost:${PUERTO}` },
  webServer: {
    command: `npx astro preview --port ${PUERTO}`,
    port: PUERTO,
    reuseExistingServer: true,
  },
  projects: [
    { name: 'escritorio', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'celular', use: { ...devices['Pixel 7'], viewport: { width: 390, height: 844 } } },
  ],
});
