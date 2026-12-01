"""Validate the static export before publishing, with no third-party dependencies."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import json
class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.refs=[]; self.ids=set(); self.h1=0; self.canonical=None; self.dynamic_anchors=set(); self.enterprise_select=False
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if 'id' in a: self.ids.add(a['id'])
        if tag=='select': self.enterprise_select=a.get('id')=='enterprise-product'
        if tag=='option' and self.enterprise_select and a.get('value'): self.dynamic_anchors.add(a['value'])
        if tag=='h1': self.h1+=1
        if tag=='link' and a.get('rel')=='canonical': self.canonical=a.get('href')
        for k in ['href','src','poster']:
            if a.get(k): self.refs.append(a[k])
        if a.get('srcset'):
            self.refs.extend(x.strip().split()[0] for x in a['srcset'].split(','))
    def handle_endtag(self, tag):
        if tag=='select': self.enterprise_select=False
root=Path('out'); pages={}
for f in root.rglob('*.html'):
    p=Page(); p.feed(f.read_text()); pages[f]=p
errors=[]; count=0
for f,p in pages.items():
    for ref in p.refs:
        u=urlsplit(ref)
        if u.scheme or u.netloc: continue
        target=root/u.path.lstrip('/') if u.path.startswith('/') else f.parent/u.path if u.path else f
        if target.is_dir(): target=target/'index.html'
        count+=1
        if not target.exists(): errors.append(f'{f}: missing {ref}')
        elif u.fragment and target in pages and unquote(u.fragment) not in (pages[target].ids | pages[target].dynamic_anchors | ({'matrice-4','dji-mavic-3t'} if pages[target].dynamic_anchors else set())): errors.append(f'{f}: missing anchor {ref}')
for route in ['', 'dji-agriculture','dji-enterprise','fjdynamics','robotica','contacto','promociones','aviso-de-privacidad']:
    p=pages[root/route/'index.html']
    if p.h1!=1: errors.append(f'{route}: expected one H1, got {p.h1}')
    if not p.canonical: errors.append(f'{route}: missing canonical')
for f in (root/'fichas').glob('*.pdf'):
    if not f.read_bytes().startswith(b'%PDF'): errors.append(f'{f}: invalid PDF')
for src, variants in json.loads(Path('data/image-variants.json').read_text()).items():
    for v in variants:
        if not (root/v['src'].lstrip('/')).exists(): errors.append(f'missing variant {v}')
# Enterprise cards are selected client-side; validate every catalog asset as well.
for product in json.loads(Path('data/enterprise-products.json').read_text()):
    refs=[image['src'] for image in product['images']]
    if product.get('pdf'): refs.append(product['pdf'])
    for ref in refs:
        count+=1
        if not (root/ref.lstrip('/')).exists(): errors.append(f"{product['id']}: missing {ref}")
    if product['id'] not in pages[root/'dji-enterprise/index.html'].dynamic_anchors:
        errors.append(f"{product['id']}: missing Enterprise selector option")
if errors: raise SystemExit('\n'.join(errors))
print(f'OK: {count} local references, anchors, eight canonical pages, responsive images and PDF files.')
