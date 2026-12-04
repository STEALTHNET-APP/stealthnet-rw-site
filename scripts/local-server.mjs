import { spawn } from 'node:child_process'
import { createRequire } from 'node:module'
import { parseArgs } from 'node:util'

const { values } = parseArgs({
  args: process.argv.slice(2),
  options: { port: { type: 'string', short: 'p' } },
})
const port = values.port || process.env.PORT || '4187'
const next = createRequire(import.meta.url).resolve('next/dist/bin/next')
const server = spawn(process.execPath, [next, 'dev', '--hostname', '127.0.0.1', '--port', port], {
  stdio: 'inherit',
})
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => server.kill(signal))
}
server.once('exit', (code) => {
  process.exitCode = code ?? 0
})
