/// <reference types="node" />
import { describe, expect, it } from 'vitest'
import { allPatterns } from '../data'
import { codeFor } from './codeNames'
import { articles } from './systemDesignArticles'
import { documentedOutput, runPython, runTypeScript } from './sampleRunner'

// Python needs a local interpreter, so that check is opt-in (set PYTHON=python3 where `python` is missing):
//   RUN_PYTHON_SAMPLES=1 npx vitest run src/test/samples.test.ts
const withPython = process.env.RUN_PYTHON_SAMPLES === '1'

describe.each(allPatterns.map(p => [p.slug, p] as const))('%s code samples', (_slug, pattern) => {
  it('runs the TypeScript sample', () => {
    expect(runTypeScript(codeFor(pattern, 'typescript')).length).toBeGreaterThan(0)
  })

  it.runIf(withPython)('prints exactly the output documented in the Python sample', () => {
    const code = codeFor(pattern, 'python')
    const documented = documentedOutput(code)
    expect(documented, 'the Python sample should end with an # Output: block').not.toBeNull()
    expect(runPython(code)).toEqual(documented)
  })
})

const articleSamples = articles
  .filter(([, article]) => (article.code_examples?.length ?? 0) > 0)
  .map(([slug, article]) => [slug, { slug, code_examples: article.code_examples }] as const)

describe.each(articleSamples)('%s system design code samples', (_slug, source) => {
  // Always on: keeps the two languages printing the same lines, and so the same numbers.
  it('prints in TypeScript exactly what the Python sample documents', () => {
    const documented = documentedOutput(codeFor(source, 'python'))
    expect(documented, 'the Python sample should end with an # Output: block').not.toBeNull()
    expect(runTypeScript(codeFor(source, 'typescript'))).toEqual(documented)
  })

  it.runIf(withPython)('prints exactly the output documented in the Python sample', () => {
    const code = codeFor(source, 'python')
    expect(runPython(code)).toEqual(documentedOutput(code))
  })
})
