import { readFileSync } from 'node:fs';
import { parse } from 'parse5';

const site = 'https://gndx.dev';
const local = path => readFileSync('dist/client' + path, 'utf8');
const locations = xml => Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1]);
const issues = [];

async function download(url) {
  if (new URL(url).origin !== site) throw new Error('Unexpected origin: ' + url);
  const response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(20000) });
  if (response.status !== 200) throw new Error('HTTP ' + response.status);
  if (/noindex/i.test(response.headers.get('x-robots-tag') || '')) throw new Error('X-Robots-Tag noindex');
  return response.text();
}

function metadata(html) {
  const doc = parse(html.split('</head>')[0]);
  const root = doc.childNodes.find(n => n.tagName === 'html');
  const head = root.childNodes.find(n => n.tagName === 'head');
  const result = { alternates: {} };
  for (const node of head.childNodes) {
    if (!node.attrs) continue;
    const attrs = Object.fromEntries(node.attrs.map(a => [a.name, a.value]));
    if (node.tagName === 'title') result.title = node.childNodes[0]?.value;
    if (attrs.name === 'description') result.description = attrs.content;
    if (attrs.name === 'robots') result.robots = attrs.content;
    if (attrs.rel === 'canonical') result.canonical = attrs.href;
    if (attrs.hreflang) result.alternates[attrs.hreflang] = attrs.href;
  }
  return result;
}

const index = locations(await download(site + '/sitemap-index.xml'));
const urls = (await Promise.all(index.map(async url => locations(await download(url))))).flat();
if (!urls.length || new Set(urls).size !== urls.length) throw new Error('Empty sitemap or duplicate URLs');
const expected = locations(local('/sitemap-0.xml'));
if (expected.length !== urls.length || expected.some(url => !urls.includes(url))) {
  throw new Error('Published sitemap differs from the local build. Check the deployment.');
}
const queue = [...urls];
async function worker() {
  while (queue.length) {
    const url = queue.shift();
    try {
      const actual = metadata(await download(url));
      const built = metadata(local(new URL(url).pathname + 'index.html'));
      if (actual.canonical !== url || !actual.robots?.startsWith('index,')) throw new Error('Canonical or robots mismatch');
      for (const key of Object.keys(built)) {
        if (JSON.stringify(actual[key]) !== JSON.stringify(built[key])) issues.push({ url, key });
      }
    } catch (error) {
      issues.push({ url, error: error.message });
    }
    await new Promise(resolve => setTimeout(resolve, 150));
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
console.log({ pages: urls.length, issues: issues.length });
if (issues.length) {
  console.error(issues);
  process.exitCode = 1;
}
