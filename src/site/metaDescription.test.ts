import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { clipMetaDescription, META_DESCRIPTION_MAX, META_DESCRIPTION_MIN, metaDescriptionProblem } from './metaDescription.ts'
import { indexableStaticMeta } from './indexableMeta.ts'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')

function indexableHtmlMeta() {
  const files: [string, string][] = [
    ['index.html', '/'],
    ['en/index.html', '/en/'],
    ['app/index.html', '/app/'],
    ['health/index.html', '/health/'],
  ]
  const pages: { path: string; description: string }[] = []
  for (const [file, urlPath] of files) {
    const html = fs.readFileSync(path.join(root, file), 'utf8')
    const robots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? ''
    if (robots.includes('noindex')) continue
    const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1]
    assert.ok(description, `${file} is indexable but has no meta description`)
    pages.push({ path: urlPath, description })
  }
  return pages
}

test('clipMetaDescription leaves an in-range description unchanged and caps a long one', () => {
  const short = 'קצר'
  assert.equal(clipMetaDescription(short), short)
  const exact = 'א'.repeat(META_DESCRIPTION_MAX)
  assert.equal(clipMetaDescription(exact), exact)
  const long = `${'מילה '.repeat(40)}סוף`
  assert.ok(long.length > META_DESCRIPTION_MAX)
  const clipped = clipMetaDescription(long)
  assert.equal(metaDescriptionProblem(clipped), null)
  assert.ok(clipped.endsWith('…'))
  assert.ok(!clipped.endsWith(' …'))
  assert.ok(clipped.length >= META_DESCRIPTION_MIN)
  assert.ok(clipped.length <= META_DESCRIPTION_MAX)
})

test('every indexable meta description is between 110 and 160 characters', () => {
  const pages = [
    ...indexableHtmlMeta(),
    ...indexableStaticMeta().map((page) => ({
      path: page.path,
      description: clipMetaDescription(page.description),
    })),
  ]
  const problems = pages.flatMap((page) => {
    const problem = metaDescriptionProblem(page.description)
    return problem ? [`${page.path}: ${problem} — ${page.description}`] : []
  })
  assert.deepEqual(problems, [])
  // Home (he + en) plus the static library. Guards against the list going empty.
  assert.ok(pages.length > 50, `expected the full indexable set, got ${pages.length}`)
})
