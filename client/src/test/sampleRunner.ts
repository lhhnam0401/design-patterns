/// <reference types="node" />
import { spawnSync } from 'node:child_process'
import { format } from 'node:util'
import { createContext, runInContext } from 'node:vm'
import ts from 'typescript'

const transpile = (code: string) => ts.transpileModule(code, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
}).outputText

function logger() {
  const lines: string[] = []
  const log = (...args: unknown[]) => { lines.push(...format(...args).split('\n')) }
  return { lines, console: { log, info: log, warn: log, error: log } }
}

/** Transpiles a synchronous TypeScript sample and runs it in a fresh context. Returns the lines it logs. */
export function runTypeScript(code: string): string[] {
  const { lines, console } = logger()
  const context = createContext({ console, exports: {}, module: { exports: {} } })
  runInContext(transpile(code), context, { timeout: 5000 })
  return lines
}

const ASYNC_CAP_MS = 5000
const nextMacrotask = () => new Promise<void>(resolve => setImmediate(resolve))

/**
 * Runs a TypeScript sample that may use timers and promises, as the concurrency patterns do.
 * The sample gets the host's timers; the run ends once no timer is pending and the microtask
 * queue is empty, or fails after five seconds. Returns the lines it logged, in order.
 */
export async function runTypeScriptAsync(code: string): Promise<string[]> {
  const { lines, console } = logger()
  const pending = new Set<ReturnType<typeof setTimeout>>()
  const failures: unknown[] = []
  const context = createContext({
    console,
    exports: {},
    module: { exports: {} },
    queueMicrotask,
    setTimeout: (callback: (...args: unknown[]) => void, ms?: number, ...args: unknown[]) => {
      const handle = setTimeout(() => {
        pending.delete(handle)
        try { callback(...args) } catch (error) { failures.push(error) }
      }, ms)
      pending.add(handle)
      return handle
    },
    clearTimeout: (handle: ReturnType<typeof setTimeout>) => {
      pending.delete(handle)
      clearTimeout(handle)
    },
  })
  const onRejection = (reason: unknown) => { failures.push(reason) }
  process.on('unhandledRejection', onRejection)
  try {
    const result: unknown = runInContext(transpile(code), context, { timeout: 5000 })
    if (result && typeof (result as Promise<unknown>).then === 'function') {
      ;(result as Promise<unknown>).then(undefined, onRejection)
    }
    const started = Date.now()
    // Two quiet macrotasks in a row: nothing pending, and nothing a microtask scheduled since.
    for (let quiet = 0; quiet < 2;) {
      if (Date.now() - started > ASYNC_CAP_MS) {
        for (const handle of pending) clearTimeout(handle)
        throw new Error(`sample still had ${pending.size} timer(s) pending after ${ASYNC_CAP_MS} ms`)
      }
      await nextMacrotask()
      if (pending.size > 0) {
        quiet = 0
        await new Promise(resolve => setTimeout(resolve, 1))
      } else {
        quiet++
      }
    }
  } finally {
    process.off('unhandledRejection', onRejection)
  }
  if (failures.length) throw failures[0]
  return lines
}

/**
 * Runs a Python sample with the local interpreter (`$PYTHON`, default `python`).
 * Returns null when that interpreter is not installed.
 */
export function runPython(code: string): string[] | null {
  const result = spawnSync(process.env.PYTHON ?? 'python', ['-X', 'utf8', '-'], {
    input: code,
    encoding: 'utf8',
    timeout: 30000,
    env: { ...process.env, PYTHONIOENCODING: 'utf-8' },
  })
  if (result.error) return null
  if (result.status !== 0) throw new Error(result.stderr)
  return result.stdout.replace(/\r\n/g, '\n').replace(/\s+$/, '').split('\n')
}

/** The lines of the trailing `# Output:` comment block, without the `# ` prefix. */
export function documentedOutput(code: string): string[] | null {
  const lines = code.split('\n')
  const start = lines.findIndex(line => /^# Output:\s*$/.test(line))
  if (start === -1) return null
  return lines.slice(start + 1)
    .filter(line => line.startsWith('#'))
    .map(line => line.replace(/^# ?/, ''))
}
