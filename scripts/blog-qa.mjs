#!/usr/bin/env node
// Blog layout gate — runs as the Vercel build step (vercel.json buildCommand).
// Every static post in public/blog/*.html must use the standard post template,
// or the deploy FAILS. This is what keeps "plopped on the page" posts (no
// sidebar, no photo, emoji hero) from ever shipping again.
//
// Standard template (see any good post, e.g. how-to-write-a-blues-song.html):
//   <header class="post-hero"> span.post-category, <h1>, p.subtitle, div.post-meta </header>
//   <article class="post-body">  first child: <img class="post-hero-img" src="/blog/media/<slug>.jpg">
//   /blog/blog.css + /blog/blog-layout.js (builds the sticky sidebar + TOC)
// The photo is provisioned automatically by the soniq-api Worker on first request.
import { readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'blog');
const fails = [];
for (const name of readdirSync(dir).filter(f => f.endsWith('.html') && f !== 'index.html')) {
  const slug = name.replace(/\.html$/, '');
  const s = readFileSync(join(dir, name), 'utf8');
  const bad = [];
  const hero = (s.match(/<(?:header|div) class="post-hero">([\s\S]*?)<\/(?:header|div)>\s*(?:<!--[^>]*-->\s*)*<article/) || [])[1];
  if (!hero) bad.push('missing <header class="post-hero">');
  else {
    if (!/<h1>/.test(hero)) bad.push('hero needs a plain <h1> (no class)');
    if (/post-hero-inner|post-title|post-subtitle/.test(hero)) bad.push('legacy hero markup (post-hero-inner / post-title / post-subtitle)');
    if (!/class="subtitle"/.test(hero)) bad.push('hero needs <p class="subtitle">');
  }
  if (/class="post-hero-image/.test(s)) bad.push('emoji/placeholder hero box (div.post-hero-image) — use a real photo');
  if (/<article class="post-content"/.test(s)) bad.push('article must be class="post-body" (post-content gets no sidebar)');
  const art = s.split('<article class="post-body">')[1];
  if (!art) bad.push('missing <article class="post-body">');
  else if (!new RegExp(`^\\s*<img class="post-hero-img" src="/blog/media/${slug}\\.jpg"`).test(art))
    bad.push(`article must open with <img class="post-hero-img" src="/blog/media/${slug}.jpg"> (unique photo, not a shared /blog/img/ image)`);
  if (/class="site-footer"/.test(s) || !/class="blog-footer"/.test(s)) bad.push('footer must be <footer class="blog-footer"> (site-footer is unstyled on blog pages)');
  if (!s.includes('/blog/blog.css')) bad.push('missing /blog/blog.css');
  if (!s.includes('/blog/blog-layout.js')) bad.push('missing /blog/blog-layout.js (sidebar)');
  if (bad.length) fails.push(`✗ ${name}\n    - ${bad.join('\n    - ')}`);
}
if (fails.length) {
  console.error(`\nBLOG QA FAILED — ${fails.length} post(s) don't use the standard template:\n\n${fails.join('\n')}\n\nFix: python normalize, or copy the structure of public/blog/how-to-write-a-blues-song.html.\n`);
  process.exit(1);
}
console.log('blog-qa: all static posts use the standard template ✓');
