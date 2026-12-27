import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parse } from 'parse5';
import { buildSearchIndex } from '../src/utils/blogSearch.ts';

const root = 'dist/client';
const read = file => readFileSync(root + '/' + file, 'utf8');
const pages = new Set(globSync('**/index.html', { cwd: root }).map(file => '/' + file.slice(0, -10)));
const locales = ['es', 'en', 'pt'];
const posts = JSON.parse(read('api/blog-search.json'));

test('Search and feeds cover the published posts in each language', () => {
  assert.equal(new Set(posts.map(post => post.url)).size, posts.length);
  for (const lang of locales) {
    const prefix = lang === 'es' ? '' : lang + '/';
    const entries = posts.filter(post => post.locale === lang);
    assert.ok(entries.length);
    assert.equal(JSON.parse(read(prefix + 'feed.json')).items.length, entries.length);
    assert.match(read(prefix + 'rss.xml'), /<rss\b/);
    for (const entry of entries) {
      assert.ok(entry.title && entry.body && pages.has(entry.url), entry.url);
    }
  }
});

test('Search indexes only the active language, even when the same topic exists in all three', () => {
  for (const locale of locales) {
    const index = buildSearchIndex(posts, locale);
    assert.deepEqual(index.map(post => post.url), posts.filter(post => post.locale === locale).map(post => post.url));
    const matches = index.filter(post => post.fullText.includes('javascript'));
    assert.ok(matches.length > 0);
    assert.ok(matches.every(post => post.locale === locale));
    assert.deepEqual(buildSearchIndex(posts.filter(post => post.locale !== locale), locale), []);
  }
});

function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
}

test('Language links resolve and taxonomy pages contain posts', () => {
  assert.ok(pages.has('/'));
  for (const path of pages) {
    const languages = new Set();
    let hasPost = false;
    for (const node of elements(parse(read(path.slice(1) + 'index.html')))) {
      if (node.tagName === 'article') hasPost = true;
      if (node.tagName !== 'a') continue;
      const attrs = Object.fromEntries(node.attrs.map(({ name, value }) => [name, value]));
      const lang = attrs['data-lang'];
      if (!lang) continue;
      languages.add(lang);
      assert.ok(pages.has(attrs.href), path + ' -> ' + attrs.href);
      assert.equal(attrs.href.match(/^\/(en|pt)\//)?.[1] ?? 'es', lang, path);
      if (posts.some(post => post.url === path)) {
        assert.ok(posts.some(post => post.url === attrs.href), attrs.href);
      }
    }
    assert.deepEqual(languages, new Set(locales), path);
    if (/\/(tags|categories)\/[^/]+\/$/.test(path)) assert.ok(hasPost, path);
  }
});

test('Discovery and PWA assets are present', () => {
  assert.match(read('robots.txt'), /Sitemap: https:\/\/gndx.dev\/sitemap-index.xml/);
  assert.match(read('sitemap-index.xml'), /<sitemapindex/);
  assert.ok(JSON.parse(read('manifest.webmanifest')).icons.length);
  for (const file of ['registerSW.js', 'sw.js']) assert.ok(read(file).length);
});

test('Article previews render different titles in each language', () => {
  for (const lang of locales) {
    const entries = posts.filter(post => post.locale === lang);
    const preview = post => readFileSync(root + '/og' + post.url.replace(/\/$/, '.png'));
    const first = entries[0];
    const other = entries.find(post => post.title !== first.title);
    assert.ok(!preview(first).equals(preview(other)), lang);
  }
});

test('Sitemap, canonical URLs, language alternates and article metadata agree', () => {
  const site = 'https://gndx.dev';
  const listed = new Set([...read('sitemap-0.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]));
  const alternates = new Map();
  const titles = new Map();
  const descriptions = new Map();
  const inbound = new Set();
  const indexable = new Set(listed);
  assert.equal(listed.size, read('sitemap-0.xml').match(/<loc>/g).length);
  const articles = new Set(posts.map(post => post.url));
  for (const path of pages) {
    const url = site + path;
    const links = new Map();
    const canonical = [];
    const schemas = [];
    let robots, image, description, title, language;
    const articleLinks = new Set();
    const languageMenu = new Map();
    let headings = 0;
    for (const node of elements(parse(read(path.slice(1) + 'index.html')))) {
      if (node.tagName === 'h1') headings++;
      if (node.tagName === 'title' && !title) title = node.childNodes[0]?.value;
      if (node.tagName === 'html') language = node.attrs.find(a => a.name === 'lang')?.value;
      if (!['link', 'meta', 'script', 'a'].includes(node.tagName)) continue;
      const a = Object.fromEntries(node.attrs.map(({ name, value }) => [name, value]));
      if (node.tagName === 'a' && a.href) {
        const target = new URL(a.href, url);
        if (target.origin === site && !/\.[^/]+$/.test(target.pathname)) {
          assert.ok(pages.has(target.pathname), path + ' -> ' + target.pathname);
          if (a['data-lang']) languageMenu.set(a['data-lang'], target.href);
          if (articles.has(target.pathname)) articleLinks.add(target.href);
          if (indexable.has(url) && !a['data-lang'] && target.pathname !== path) inbound.add(target.pathname);
        }
      }
      if (a.name === 'robots') robots = a.content;
      if (a.name === 'description') description = a.content;
      if (a.property === 'og:image') image = a.content;
      if (a.rel === 'canonical') canonical.push(a.href);
      if (a.hreflang && node.tagName === 'link') links.set(a.hreflang, a.href);
      if (a.type === 'application/ld+json') schemas.push(JSON.parse(node.childNodes[0].value));
    }
    assert.equal(headings, 1, path);
    assert.ok(description && robots, path);
    assert.deepEqual(canonical, [url], path);
    assert.equal(listed.delete(url), !robots.includes('noindex'), path);
    if (indexable.has(url)) {
      assert.ok(title?.trim() && description.trim(), path);
      for (const [store, value] of [[titles, title], [descriptions, description]]) {
        assert.ok(!store.has(value), path + ' duplicates ' + store.get(value));
        store.set(value, path);
      }
      assert.equal(language, path.match(/^\/(en|pt)\//)?.[1] ?? 'es', path);
      assert.equal(links.get(language), url, path);
      assert.equal(links.get('x-default'), links.get('es'), path);
      for (const lang of locales) {
        assert.ok(indexable.has(links.get(lang)), path + ' -> ' + lang);
        assert.equal(languageMenu.get(lang), links.get(lang), path);
      }
      alternates.set(url, links);
    }
    if (/\/categories\/[^/]+\/$/.test(path)) {
      const collection = schemas.flatMap(schema => schema['@graph'] ?? [])
        .find(item => item['@type'] === 'CollectionPage');
      assert.equal(collection?.url, url, path);
      assert.equal(collection.breadcrumb.itemListElement.at(-1).item, url);
      const list = collection.mainEntity;
      assert.equal(list['@type'], 'ItemList');
      assert.ok(list.numberOfItems > 0);
      assert.equal(list.numberOfItems, list.itemListElement.length);
      assert.deepEqual(new Set(list.itemListElement.map(item => item.url)), articleLinks, path);
    }
    if (articles.has(path)) {
      const article = schemas.find(schema => schema['@type'] === 'BlogPosting');
      assert.equal(article.url, url);
      assert.equal(article.image.url, image);
      assert.ok(!image.endsWith('/blog-placeholder.jpg'), path);
      if (image.startsWith(site + '/og/')) assert.ok(readFileSync(root + new URL(image).pathname).length);
      assert.deepEqual(new Set(links.keys()), new Set([...locales, 'x-default']), path);
    }
  }
  assert.equal(listed.size, 0);
  for (const [url, links] of alternates) {
    assert.ok(inbound.has(new URL(url).pathname), 'No internal link to ' + url);
    for (const href of links.values()) {
      assert.deepEqual(alternates.get(href), links, url + ' -> ' + href);
    }
  }
});

test('Permanent redirects point to existing destinations without chains', () => {
  for (const rule of read('_redirects').trim().split('\n')) {
    const [from, to, status] = rule.trim().split(/\s+/);
    if (status !== '301' || !to.startsWith('/')) continue;
    assert.ok(!pages.has(from), from);
    if (to.endsWith('/')) assert.ok(pages.has(to), rule);
    else assert.ok(read(to.slice(1)).length);
  }
});

test('Every article is linked from its local blog archive and topic navigation is crawlable', () => {
  for (const lang of locales) {
    const prefix = lang === 'es' ? '' : lang + '/';
    const links = file => new Set([...elements(parse(read(prefix + file)))]
      .filter(node => node.tagName === 'a')
      .map(node => node.attrs.find(a => a.name === 'href')?.value));
    const home = links('index.html');
    for (const section of ['blog', 'categories', 'mentoria', 'mediakit']) {
      assert.ok(home.has('/' + prefix + section + '/'), lang + ' ' + section);
    }
    const archive = links('blog/index.html');
    for (const post of posts.filter(post => post.locale === lang)) {
      assert.ok(archive.has(post.url), post.url);
    }
    const javascript = links('categories/javascript/index.html');
    assert.ok(javascript.has('/' + prefix + 'blog/entendiendo-map-en-javascript/'));
    assert.ok(javascript.has('/' + prefix + 'blog/como-aprender-a-programar/'));
  }
});

test('Search has a single accessible header trigger on home, blog and article pages', () => {
  for (const locale of locales) {
    const home = locale === 'es' ? '/' : '/' + locale + '/';
    const article = posts.find(post => post.locale === locale).url;
    for (const path of [home, home + 'blog/', home + 'blog/2/', article]) {
      const nodes = [...elements(parse(read(path.slice(1) + 'index.html')))];
      const attr = (node, name) => node.attrs.find(a => a.name === name)?.value;
      const search = nodes.filter(node => node.tagName === 'blog-search');
      assert.equal(search.length, 1, path);
      assert.equal(attr(search[0], 'data-locale'), locale);
      const header = nodes.find(node => node.tagName === 'header');
      assert.ok(header && [...elements(header)].includes(search[0]), path);
      const triggers = nodes.filter(node => attr(node, 'aria-controls') === 'blog-search-dialog');
      assert.equal(triggers.length, 1, path);
      assert.ok(attr(triggers[0], 'aria-label'));
      assert.equal(nodes.filter(node => attr(node, 'id') === 'blog-search-dialog').length, 1);
    }
  }
});

test('Studio and its guides link to each other in the active language', () => {
  for (const locale of locales) {
    const prefix = locale === 'es' ? '/' : '/' + locale + '/';
    const studio = prefix + 'servicios/';
    const links = (path, tag) => {
      const root = [...elements(parse(read(path.slice(1) + 'index.html')))].find(node => node.tagName === tag);
      return new Set([...elements(root)].filter(n => n.tagName === 'a').map(n => n.attrs.find(a => a.name === 'href')?.value));
    };
    assert.ok(links(prefix, 'header').has(studio));
    const landing = links(studio, 'main');
    assert.ok(landing.has('https://www.linkedin.com/in/oscarbarajas/'));
    for (const slug of ['como-cotizar-un-mvp', 'app-con-ia-a-produccion']) {
      const guide = prefix + 'blog/' + slug + '/';
      assert.ok(landing.has(guide), guide);
      assert.ok(links(guide, 'main').has(studio), guide);
    }
  }
});

test('Studio keeps Colombian SEO metadata and a location-neutral sales pitch', () => {
  const nodes = [...elements(parse(read('servicios/index.html')))];
  const attr = (node, key) => node.attrs.find(a => a.name === key)?.value;
  const service = nodes.filter(node => attr(node, 'type') === 'application/ld+json')
    .map(node => JSON.parse(node.childNodes[0].value)).find(schema => schema['@type'] === 'Service');
  assert.equal(service.url, 'https://gndx.dev/servicios/');
  assert.deepEqual(service.areaServed, { '@type': 'Country', name: 'Colombia' });
  assert.equal(attr(nodes.find(node => attr(node, 'property') === 'og:locale'), 'content'), 'es_CO');
  assert.match(nodes.find(node => node.tagName === 'title').childNodes[0].value, /software a la medida en Colombia/i);
  const studio = nodes.find(node => attr(node, 'class')?.split(' ').includes('studio'));
  const text = node => node.value ?? (node.childNodes ?? []).map(text).join(' ');
  const pitch = text(studio);
  assert.doesNotMatch(pitch, /Medellín|Colombia/i);
  assert.match(pitch, /¿Qué recibo al terminar el proyecto\?/);
  assert.match(read('blog/como-cotizar-un-mvp/index.html'), /pesos colombianos/i);
});

test('Studio shares a localized, crawlable card matching its canonical URL and Service', () => {
  for (const lang of locales) {
    const path = (lang === 'es' ? '' : lang + '/') + 'servicios/';
    const url = 'https://gndx.dev/' + path;
    const nodes = [...elements(parse(read(path + 'index.html')))];
    const attr = (node, key) => node.attrs.find(a => a.name === key)?.value;
    const meta = key => attr(nodes.find(n => [attr(n, 'property'), attr(n, 'name')].includes(key)), 'content');
    assert.equal(attr(nodes.find(n => attr(n, 'rel') === 'canonical'), 'href'), url);
    assert.equal(meta('og:url'), url);
    assert.match(meta('robots'), /^index,follow/);
    assert.equal(nodes.filter(n => n.tagName === 'h1').length, 1);
    assert.ok(read('sitemap-0.xml').includes('<loc>' + url + '</loc>'));
    const image = 'https://gndx.dev/og/servicios/' + lang + '.png';
    assert.equal(meta('og:image'), image);
    assert.equal(meta('twitter:image'), image);
    assert.equal(meta('twitter:card'), 'summary_large_image');
    assert.match(meta('og:image:alt'), /GNDX Studio/);
    const png = readFileSync(root + new URL(image).pathname);
    assert.equal(png.readUInt32BE(16), 1200);
    assert.equal(png.readUInt32BE(20), 630);
    const service = nodes.filter(n => attr(n, 'type') === 'application/ld+json')
      .map(n => JSON.parse(n.childNodes[0].value)).find(s => s['@type'] === 'Service');
    assert.equal(service.image, image);
    assert.equal(service.mainEntityOfPage['@id'], url + '#webpage');
  }
});
