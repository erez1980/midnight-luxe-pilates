// Tell IndexNow about the URLs in dist/sitemap.xml after a production deploy.
// https://www.indexnow.org/documentation
//
// The key is public (it is the file at the site root). This script refuses to
// POST unless it is running in GitHub Actions for a production deploy of main.
// Pull requests never submit, even if the workflow step is copied onto them.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
export const SITE_HOST = 'rkpilatestudio.com';
const KEY_FILE_RE = /^[0-9a-fA-F]{8,128}\.txt$/;
const URLS_PER_REQUEST = 10000;

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function isProductionDeploy(env = process.env) {
  if (env.GITHUB_ACTIONS !== 'true') return false;
  if (env.GITHUB_REF !== 'refs/heads/main') return false;
  // pull_request_target checks out the base branch, so GITHUB_REF can be main
  // on a PR. Never treat that as production.
  const event = env.GITHUB_EVENT_NAME || '';
  if (event === 'pull_request' || event === 'pull_request_target') return false;
  return event === 'push' || event === 'workflow_dispatch';
}

export function findIndexNowKey(publicDir) {
  const names = fs.readdirSync(publicDir).filter((name) => KEY_FILE_RE.test(name));
  if (names.length !== 1) {
    throw new Error(`expected one IndexNow key file in ${publicDir}, found ${names.length}${names.length ? `: ${names.join(', ')}` : ''}`);
  }
  const filename = names[0];
  const key = fs.readFileSync(path.join(publicDir, filename), 'utf8').trim();
  const stem = filename.slice(0, -'.txt'.length);
  if (key !== stem) throw new Error(`IndexNow key file ${filename} must contain exactly its own name`);
  return { key, filename };
}

export function sitemapLocs(xml) {
  return [...new Set([...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((match) => match[1].trim()))];
}

export function indexNowBodies({ host, key, urls }) {
  if (urls.length === 0) throw new Error('sitemap has no URLs');
  const foreign = urls.filter((url) => {
    try {
      return new URL(url).hostname !== host;
    } catch {
      return true;
    }
  });
  if (foreign.length) throw new Error(`sitemap URL is not on ${host}: ${foreign.slice(0, 3).join(', ')}`);
  const bodies = [];
  for (let i = 0; i < urls.length; i += URLS_PER_REQUEST) {
    const urlList = urls.slice(i, i + URLS_PER_REQUEST);
    bodies.push({
      host,
      key,
      keyLocation: `https://${host}/${key}.txt`,
      urlList,
    });
  }
  return bodies;
}

async function postOnce(fetchImpl, body) {
  const response = await fetchImpl(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(body),
  });
  const text = await response.text();
  return { status: response.status, text };
}

export async function submitIndexNow({ env = process.env, root = ROOT, fetchImpl = globalThis.fetch, sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms)) } = {}) {
  if (!isProductionDeploy(env)) {
    return {
      ok: true,
      submitted: false,
      message: `IndexNow skipped (event=${env.GITHUB_EVENT_NAME || 'none'}, ref=${env.GITHUB_REF || 'none'}, actions=${env.GITHUB_ACTIONS || 'none'})`,
    };
  }

  const { key, filename } = findIndexNowKey(path.join(root, 'public'));
  const distKeyPath = path.join(root, 'dist', filename);
  if (!fs.existsSync(distKeyPath)) throw new Error(`dist is missing ${filename}; build before submitting to IndexNow`);
  if (fs.readFileSync(distKeyPath, 'utf8').trim() !== key) throw new Error('dist IndexNow key file does not match public/');

  const sitemapPath = path.join(root, 'dist', 'sitemap.xml');
  const urls = sitemapLocs(fs.readFileSync(sitemapPath, 'utf8'));
  const bodies = indexNowBodies({ host: SITE_HOST, key, urls });
  // The key file was just published. Pages can take a minute to serve it,
  // and IndexNow answers 403 until it can read the key.
  const delays = [0, 15000, 20000, 30000, 30000, 30000];
  const accepted = [];
  for (const body of bodies) {
    let last = '';
    let status = 0;
    for (let attempt = 0; attempt < delays.length; attempt++) {
      if (delays[attempt]) await sleep(delays[attempt]);
      const result = await postOnce(fetchImpl, body);
      status = result.status;
      last = result.text;
      if (status === 200 || status === 202) break;
      if (status === 400) break;
    }
    if (status !== 200 && status !== 202) {
      throw new Error(`IndexNow POST failed (${status}) for ${body.urlList.length} URLs: ${last.slice(0, 300)}`);
    }
    accepted.push({ status, count: body.urlList.length });
  }
  const count = accepted.reduce((sum, item) => sum + item.count, 0);
  return {
    ok: true,
    submitted: true,
    message: `IndexNow accepted ${count} URLs (${accepted.map((item) => item.status).join(', ')})`,
  };
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  submitIndexNow()
    .then((result) => {
      console.log(result.message);
    })
    .catch((error) => {
      console.error(error instanceof Error ? error.message : error);
      process.exit(1);
    });
}
