"""Normalize legacy static SONIQ blog posts to the standard post template (minimal-diff, idempotent)."""
import sys, re, pathlib, html
d = pathlib.Path(sys.argv[1]); SITE = 'https://www.mysoniq.com'
for f in sorted(d.glob('*.html')):
    if f.name == 'index.html': continue
    slug = f.stem; s0 = s = f.read_text(encoding='utf-8'); src = f'/blog/media/{slug}.jpg'
    # 1) legacy hero: <div class="post-hero-inner"> + meta-before-h1 + post-title/post-subtitle
    m = re.search(r'<header class="post-hero">\s*<div class="post-hero-inner">(.*?)</div>\s*</header>', s, re.S)
    if m:
        inner = m.group(1)
        cat = re.search(r'<span class="post-category">(.*?)</span>', inner, re.S)
        rt = re.search(r'<span class="post-read-time">(.*?)</span>', inner, re.S)
        h1 = re.search(r'<h1[^>]*>(.*?)</h1>', inner, re.S)
        sub = re.search(r'<p class="post-subtitle">(.*?)</p>', inner, re.S)
        new = ('<header class="post-hero">\n'
               f'    <span class="post-category">{cat.group(1) if cat else "Guides"}</span>\n'
               f'    <h1>{h1.group(1)}</h1>\n'
               + (f'    <p class="subtitle">{sub.group(1)}</p>\n' if sub else '')
               + '    <div class="post-meta">' + (f'<span>⏱ {rt.group(1)}</span>' if rt else '') + '</div>\n'
               '  </header>')
        s = s[:m.start()] + new + s[m.end():]
    # 2) drop emoji / placeholder hero boxes
    s = re.sub(r'\n?[ \t]*<div class="post-hero-image[^"]*"[^>]*>[^<]*</div>', '', s)
    # 3) article class
    s = s.replace('<article class="post-content">', '<article class="post-body">')
    # 4) one unique hero photo, first thing in the article
    s = re.sub(r'\n?<img class="post-hero-img"[^>]*>', '', s) if src not in s.split('<article class="post-body">',1)[-1][:600] else s
    if src not in s.split('<article class="post-body">',1)[-1][:600]:
        h1t = re.search(r'<h1[^>]*>(.*?)</h1>', s, re.S)
        alt = html.escape(re.sub('<[^>]+>', '', h1t.group(1)).strip() if h1t else slug, quote=True)
        s = s.replace('<article class="post-body">', f'<article class="post-body">\n<img class="post-hero-img" src="{src}" alt="{alt}" width="1600" height="914" loading="eager" style="width:100%;height:auto;border-radius:12px;margin:0 0 28px">', 1)
    # 5) social images
    s = re.sub(r'(<meta (?:property|name)="(?:og|twitter):image" content=")[^"]*(")', r'\g<1>' + SITE + src + r'\2', s)
    if s != s0: f.write_text(s, encoding='utf-8'); print('FIXED', slug)
    else: print('ok   ', slug)
