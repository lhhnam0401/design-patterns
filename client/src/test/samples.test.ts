/// <reference types="node" />
import { describe, expect, it } from 'vitest'
import { allPatterns } from '../data'
import { codeFor } from './codeNames'
import type { CodeExample } from '../types/pattern'
import { architectureArticles } from './architectureArticles'
import { principleArticles } from './principleArticles'
import { articles } from './systemDesignArticles'
import { documentedOutput, runPython, runTypeScriptAsync } from './sampleRunner'

// Python needs a local interpreter, so that check is opt-in (set PYTHON=python3 where `python` is missing):
//   RUN_PYTHON_SAMPLES=1 npx vitest run src/test/samples.test.ts
const withPython = process.env.RUN_PYTHON_SAMPLES === '1'

describe.each(allPatterns.map(p => [p.slug, p] as const))('%s code samples', (_slug, pattern) => {
  const concurrent = pattern.category === 'concurrency'

  it('runs the TypeScript sample', async () => {
    expect((await runTypeScriptAsync(codeFor(pattern, 'typescript'))).length).toBeGreaterThan(0)
  })

  // Concurrent samples must be deterministic, so both languages can promise the same lines.
  it.runIf(concurrent)('prints in TypeScript exactly what the Python sample documents', async () => {
    const documented = documentedOutput(codeFor(pattern, 'python'))
    expect(documented, 'the Python sample should end with an # Output: block').not.toBeNull()
    expect(await runTypeScriptAsync(codeFor(pattern, 'typescript'))).toEqual(documented)
  })

  it.runIf(withPython)('prints exactly the output documented in the Python sample', () => {
    const code = codeFor(pattern, 'python')
    const documented = documentedOutput(code)
    expect(documented, 'the Python sample should end with an # Output: block').not.toBeNull()
    // Threads may interleave differently from run to run; a concurrent sample must not.
    for (let run = 0; run < (concurrent ? 3 : 1); run++) expect(runPython(code), `run ${run + 1}`).toEqual(documented)
  })
})

const withCode = (list: [string, { code_examples?: CodeExample[] }][]) => list
  .filter(([, article]) => (article.code_examples?.length ?? 0) > 0)
  .map(([slug, article]) => [slug, { slug, code_examples: article.code_examples }] as const)

const articleSamples = [
  ...withCode(articles).map(([slug, source]) => [`system-design/${slug}`, source] as const),
  ...withCode(principleArticles).map(([slug, source]) => [`design-principles/${slug}`, source] as const),
  ...withCode(architectureArticles).map(([slug, source]) => [`software-architecture/${slug}`, source] as const),
]

describe.each(articleSamples)('%s code samples', (_slug, source) => {
  // Always on: keeps the two languages printing the same lines, and so the same numbers.
  it('prints in TypeScript exactly what the Python sample documents', async () => {
    const documented = documentedOutput(codeFor(source, 'python'))
    expect(documented, 'the Python sample should end with an # Output: block').not.toBeNull()
    expect(await runTypeScriptAsync(codeFor(source, 'typescript'))).toEqual(documented)
  })

  it.runIf(withPython)('prints exactly the output documented in the Python sample', () => {
    const code = codeFor(source, 'python')
    expect(runPython(code)).toEqual(documentedOutput(code))
  })
})
