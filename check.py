#!/usr/bin/env python3
"""Offline checks: local assets/links exist, JSON-LD parses, sitemap URLs map to files, canonical is the Render origin."""
import re,json,os,sys
R=os.path.dirname(os.path.abspath(__file__)); BASE='https://ragematterlabs.onrender.com'; bad=[]
def f(u):
    p=u.split('#')[0].split('?')[0]
    return os.path.join(R,p.lstrip('/'),'index.html') if p.endswith('/') else os.path.join(R,p.lstrip('/'))
pages=['index.html','projects/index.html','projects/cruising-the-sea/index.html','members/index.html','404.html']
for p in pages:
    h=open(os.path.join(R,p)).read()
    for m in re.finditer(r'(?:src|href)="(/[^"]*)"',h):
        u=m.group(1)
        if u.startswith('//'):continue
        if not os.path.exists(f(u)):bad.append(f'{p}: missing {u}')
    for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>',h,re.S):
        try:json.loads(m.group(1))
        except Exception as e:bad.append(f'{p}: bad JSON-LD {e}')
    c=re.search(r'rel="canonical" href="([^"]+)"',h)
    if not c or not c.group(1).startswith(BASE):bad.append(f'{p}: canonical')
    if 'vercel' in h.lower():bad.append(f'{p}: vercel')
    if p!='404.html' and len(re.findall(r'<h1[ >]',h))!=1:bad.append(f'{p}: h1 count')
for u in re.findall(r'<loc>([^<]+)</loc>',open(os.path.join(R,'sitemap.xml')).read()):
    if not u.startswith(BASE) or not os.path.exists(f(u[len(BASE):])):bad.append('sitemap '+u)
for fn in ('robots.txt','favicon.svg','favicon-32.png','apple-touch-icon.png','og-image.png'):
    if not os.path.exists(os.path.join(R,fn)):bad.append('missing '+fn)
print('\n'.join(bad) or 'OK: all checks passed');sys.exit(1 if bad else 0)
