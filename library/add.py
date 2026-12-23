#!/usr/bin/env python3
"""Add or update a site in sites.json.
python3 add.py '{"id":"slug","name":"..","url":"https://..","niche":"..","kind":"Concept|Client demo|Live store|Our own","date":"YYYY-MM-DD","blurb":"..","tags":[],"color":["#bg","#accent"],"stack":"Custom code"}'
Earlier version of another site: add "of":"<latest id>". Then commit and push to main: the live library updates by itself within about 5 minutes.
Without files in shots/, previews come from /api/shot. To save them: fetch /api/shot?id=<id>&b64=1 (and &m=1 for phone), decode "data" into shots/<id>.webp and shots/<id>-m.webp, run add.py again."""
import json, os, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
S = json.load(open('sites.json')); n = json.loads(sys.argv[1])
old = next((s for s in S if s['id'] == n['id']), None)
assert old or all(n.get(k) for k in ('id', 'name', 'niche', 'kind', 'blurb')), 'missing fields'
s = {**(old or {'tags': [], 'stack': 'Custom code'}), **n}
s['shot'] = os.path.exists(f"shots/{s['id']}.webp"); s['mshot'] = os.path.exists(f"shots/{s['id']}-m.webp")
S = [s if x['id'] == s['id'] else x for x in S] if old else [s] + S
json.dump(S, open('sites.json', 'w'), ensure_ascii=False, indent=1); print('ok', s['id'], len(S))
