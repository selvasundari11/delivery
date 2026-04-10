from PIL import Image
from pdf2image import convert_from_path
from pathlib import Path
import os, json

pdf_path = Path('Blinkit website images new.pdf')
out_dir = Path('output/blinkit_jpegs')
out_dir.mkdir(parents=True, exist_ok=True)

pages = convert_from_path(str(pdf_path), dpi=200)
created = []
for i, img in enumerate(pages, start=1):
    jpg_path = out_dir / f'page_{i:03d}.jpg'
    img = img.convert('RGB')
    img.save(jpg_path, 'JPEG', quality=95)
    created.append(str(jpg_path))

manifest = out_dir / 'manifest.json'
with open(manifest, 'w') as f:
    json.dump({'pdf': pdf_path.name, 'count': len(created), 'files': created}, f, indent=2)

print(len(created))