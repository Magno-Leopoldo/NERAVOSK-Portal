"""Export existing approved game assets for the portal. Reads the game; writes only dist/assets.

Usage: python scripts/prepare-review-assets.py PATH_TO_GAME
Requires Pillow. No new artwork, game sessions or Unity imports are performed.
"""
import hashlib
import json
from pathlib import Path
import shutil
import sys
from PIL import Image

game = Path(sys.argv[1]).resolve()
assets = Path(__file__).resolve().parents[1] / 'dist' / 'assets'
manifest_path = assets / 'provenance.json'
manifest = json.loads(manifest_path.read_text(encoding='utf-8-sig'))
source_records = {a['id']: a for a in json.loads((game / 'provenance/provenance.json').read_text(encoding='utf-8-sig'))['assets']}

def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def record(destination, sources, treatment, kind, source_id=None):
    row = {'file': destination, 'kind': kind, 'source_repository': 'Magno-Leopoldo/Neravosk-',
           'source_commit': '879475e369f9fe2eef5fc6d4e8c943f4e4f96326',
           'sources': [{'path': p, 'sha256': sha(game / p)} for p in sources],
           'sha256': sha(assets / destination), 'treatment': treatment}
    if source_id:
        origin = source_records[source_id]
        known = {item['path']: item['sha256'].lower() for item in origin.get('fileHashes', [])}
        for path in sources:
            if path in known and sha(game / path) != known[path]:
                raise ValueError(f'Source differs from the game provenance record: {path}')
        row.update({k: origin[k] for k in ['author', 'license', 'origin', 'generativeAI', 'aiTool', 'humanParticipation'] if k in origin})
        row['source_provenance_id'] = source_id
        if origin.get('generativeAI'):
            row['aiModel'] = None
            row['aiModelDisclosure'] = 'Exact model/version was not exposed by the original tool; no identity is inferred.'
    else:
        row.update({'author': 'Existing in-engine validation capture, recorded in the game evidence',
                    'license': 'proprietary-internal', 'capture_type': 'real_gameplay',
                    'note': 'Full screenshot from an existing internal validation session; test banner retained. No montage.'})
    manifest['assets'] = [a for a in manifest['assets'] if a['file'] != destination] + [row]

for name, prefix, stem, source_id in [('Human', 'PH001', 'human', 'ART-PLAYER-WINDOWS-HUMAN'),
                                       ('Aktsu', 'AKTSU', 'aktsu', 'ART-PLAYER-WINDOWS-AKTSU')]:
    paths = [f'Assets/Art/Characters/WindowsApproved/{name}/Idle/{d}/{prefix}_WIN_Idle_{d}_01.png' for d in ['S', 'N', 'E', 'W']]
    frames = [Image.open(game / p).convert('RGBA') for p in paths]
    assert all(f.size == (128, 128) for f in frames)
    shutil.copyfile(game / paths[0], assets / f'{stem}-sprite.png')
    record(f'{stem}-sprite.png', paths[:1], 'Byte-identical approved south Idle frame; transparent canvas and native pixels preserved.', 'approved_character', source_id)
    sheet = Image.new('RGBA', (512, 128))
    for i, frame in enumerate(frames):
        sheet.paste(frame, (i * 128, 0))
    sheet.save(assets / f'{stem}-directions.png', optimize=True)
    record(f'{stem}-directions.png', paths, 'Native RGBA frames laid side by side S, N, E, W on a transparent canvas; no resampling or repainting.', 'approved_character', source_id)

(assets / 'brand').mkdir(exist_ok=True)
logo = 'Docs/branding/NERAVOSK_logo_original_aprovada.webp'
shutil.copyfile(game / logo, assets / 'brand/neravosk-logo.webp')
record('brand/neravosk-logo.webp', [logo], 'Byte-identical founder-approved official logo.', 'official_brand', 'ART-BRAND-LOGO-001')
icon = 'Docs/branding/NERAVOSK.ico'
Image.open(game / icon).convert('RGBA').save(assets / 'brand/neravosk-emblem.png', optimize=True)
record('brand/neravosk-emblem.png', [icon], 'PNG extraction of the largest existing ICO frame; sword and ruby artwork unchanged.', 'official_brand', 'ART-BRAND-ICON-001')
shutil.copyfile(game / icon, assets / 'brand/neravosk.ico')
record('brand/neravosk.ico', [icon], 'Byte-identical official application icon.', 'official_brand', 'ART-BRAND-ICON-001')

(assets / 'gameplay').mkdir(exist_ok=True)
captures = {'vila-riacho': 'r03_humano_inicio.png', 'circulo-arcano': 'r16_demonio_inicio.png',
            'planicies-combate': 'r24_humano_slime_derrotado_xp.png',
            'magia-arcana': 'r21_demonio_projeteis_acertando.png', 'inventario': 'r10_inventario.png'}
for name, filename in captures.items():
    source = f'Docs/evidence/alpha01-release/{filename}'
    with Image.open(game / source) as im:
        assert im.size == (1280, 720)
        im.save(assets / f'gameplay/{name}.webp', lossless=True, method=6)
    record(f'gameplay/{name}.webp', [source], 'Full 1280 x 720 capture converted to lossless WebP; decoded pixels identical; no crop, removal or composition.', 'real_gameplay')

for row in manifest['assets']:
    if row['file'].startswith('bestiary/'):
        row['scope'] = 'Portal review branch; production publication awaits founder visual review.'
manifest['note'] = 'Approved existing artwork and real game captures. Concepts and validation captures are labeled. No game source, saves or editable art sources are distributed.'
manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(json.dumps({'exported': 12, 'game_modified': False, 'captures': len(captures)}, ensure_ascii=False))
