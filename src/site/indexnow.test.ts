import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  findIndexNowKey,
  indexNowBodies,
  isProductionDeploy,
  sitemapLocs,
  SITE_HOST,
  submitIndexNow,
} from '../../scripts/indexnow.mjs'

test('IndexNow runs only for a production deploy of main', () => {
  const onMain = { GITHUB_ACTIONS: 'true', GITHUB_REF: 'refs/heads/main' }
  assert.equal(isProductionDeploy({ ...onMain, GITHUB_EVENT_NAME: 'push' }), true)
  assert.equal(isProductionDeploy({ ...onMain, GITHUB_EVENT_NAME: 'workflow_dispatch' }), true)
  assert.equal(isProductionDeploy({ ...onMain, GITHUB_EVENT_NAME: 'pull_request' }), false)
  assert.equal(isProductionDeploy({ ...onMain, GITHUB_EVENT_NAME: 'pull_request_target' }), false)
  assert.equal(isProductionDeploy({ GITHUB_ACTIONS: 'true', GITHUB_REF: 'refs/pull/8/merge', GITHUB_EVENT_NAME: 'pull_request' }), false)
  assert.equal(isProductionDeploy({ ...onMain, GITHUB_EVENT_NAME: 'push', GITHUB_ACTIONS: undefined }), false)
  assert.equal(isProductionDeploy({ GITHUB_ACTIONS: 'true', GITHUB_REF: 'refs/heads/cursor/bing-meta-indexnow-cbda', GITHUB_EVENT_NAME: 'push' }), false)
})

test('a pull request build does not POST to IndexNow', async () => {
  let called = false
  const result = await submitIndexNow({
    env: { GITHUB_ACTIONS: 'true', GITHUB_REF: 'refs/heads/main', GITHUB_EVENT_NAME: 'pull_request' },
    fetchImpl: async () => {
      called = true
      throw new Error('IndexNow must not be called from a pull request')
    },
  })
  assert.equal(result.ok, true)
  assert.equal(result.submitted, false)
  assert.equal(called, false)
})

test('sitemap URLs become an IndexNow body for this host', () => {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset>
  <url><loc>https://rkpilatestudio.com/</loc></url>
  <url><loc>https://rkpilatestudio.com/en/</loc></url>
  <url><loc>https://rkpilatestudio.com/</loc></url>
</urlset>`
  const urls = sitemapLocs(xml)
  assert.deepEqual(urls, ['https://rkpilatestudio.com/', 'https://rkpilatestudio.com/en/'])
  const [body] = indexNowBodies({ host: SITE_HOST, key: 'abc12345', urls })
  assert.equal(body.host, SITE_HOST)
  assert.equal(body.key, 'abc12345')
  assert.equal(body.keyLocation, 'https://rkpilatestudio.com/abc12345.txt')
  assert.deepEqual(body.urlList, urls)
})

test('more than 10000 URLs are split across posts', () => {
  const urls = Array.from({ length: 10001 }, (_, i) => `https://rkpilatestudio.com/exercises/${i}/`)
  const bodies = indexNowBodies({ host: SITE_HOST, key: 'abc12345', urls })
  assert.equal(bodies.length, 2)
  assert.equal(bodies[0].urlList.length, 10000)
  assert.equal(bodies[1].urlList.length, 1)
})

test('a sitemap URL on another host is rejected', () => {
  assert.throws(
    () => indexNowBodies({ host: SITE_HOST, key: 'abc12345', urls: ['https://example.com/'] }),
    /not on rkpilatestudio.com/,
  )
})

test('the site root key file is the IndexNow key', () => {
  const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
  const { key, filename } = findIndexNowKey(path.join(repo, 'public'))
  assert.equal(filename, `${key}.txt`)
  assert.match(key, /^[0-9a-f]{32}$/)
  const raw = fs.readFileSync(path.join(repo, 'public', filename))
  assert.equal(raw.toString('utf8'), key)
})

test('a key file whose contents do not match its name is rejected', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'indexnow-'))
  fs.writeFileSync(path.join(dir, 'abcdef12.txt'), 'ffffeeee\n')
  assert.throws(() => findIndexNowKey(dir), /must contain exactly/)
})
