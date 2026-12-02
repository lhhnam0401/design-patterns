// `npm run build` for a local preview (`npm run preview`, e2e tests, `npm run og`): the pages point at
// http://127.0.0.1:4173 instead of the public site. Works the same on macOS, Linux and Windows.
import { spawnSync } from 'node:child_process'

const result = spawnSync('npm', ['run', 'build'], {
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, VITE_SITE_URL: 'http://127.0.0.1:4173' },
})
process.exit(result.status ?? 1)
