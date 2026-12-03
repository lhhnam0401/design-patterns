/// <reference types="node" />
import { describe, expect, it } from 'vitest'
import { runTypeScriptAsync } from './sampleRunner'

describe('async sample runner', () => {
  it('waits for timers and promises, keeping the order of the lines', async () => {
    const code = `
      const sleep = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))
      async function worker(name: string, ms: number) { await sleep(ms); console.log(name) }
      async function main() {
        console.log('start')
        await Promise.all([worker('slow', 20), worker('fast', 5)])
        queueMicrotask(() => console.log('micro'))
        await sleep(1)
        console.log('end')
      }
      main()
    `
    expect(await runTypeScriptAsync(code)).toEqual(['start', 'fast', 'slow', 'micro', 'end'])
  })

  it('reports an error thrown after an await', async () => {
    await expect(runTypeScriptAsync(`async function main() { await null; throw new Error('boom') } main()`)).rejects.toThrow('boom')
  })
})
