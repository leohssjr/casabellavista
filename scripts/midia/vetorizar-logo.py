"""Vetoriza logo.jpg sem redesenhar: amplia, limiariza e passa no potrace.
Gera src/components/ui/marca-paths.ts (monograma e "ITACARÉ" separados)."""
import re
import subprocess
import tempfile
from pathlib import Path

from PIL import Image

raiz = Path(__file__).resolve().parents[2]
ESCALA = 4
img = Image.open(raiz / "logo.jpg").convert("L")
img = img.resize((img.width * ESCALA, img.height * ESCALA), Image.LANCZOS)


def tracar(topo, base):
    faixa = img.crop((0, topo * ESCALA, img.width, base * ESCALA)).point(lambda v: 0 if v < 150 else 255)
    x0, y0, x1, y1 = faixa.point(lambda v: 255 - v).getbbox()
    corte = faixa.crop((x0, y0, x1, y1)).convert("1")
    with tempfile.TemporaryDirectory() as tmp:
        entrada, saida = Path(tmp) / "a.pbm", Path(tmp) / "a.svg"
        corte.save(entrada)
        subprocess.run(["potrace", "-s", "-t", "8", "-O", "0.2", str(entrada), "-o", str(saida)], check=True)
        svg = saida.read_text()
    transform = re.search(r'<g transform="([^"]+)"', svg).group(1)
    paths = [" ".join(d.split()) for d in re.findall(r'<path d="([^"]+)"', svg)]
    # o potrace mede o SVG em pt com o mesmo número de pixels de entrada
    viewbox = re.search(r'viewBox="([^"]+)"', svg).group(1)
    return viewbox, transform, paths


linhas = ["// Gerado por scripts/midia/vetorizar-logo.py a partir de logo.jpg. Não edite à mão.", ""]
for nome, (topo, base) in {"monograma": (200, 770), "cidade": (770, 880)}.items():
    viewbox, transform, paths = tracar(topo, base)
    linhas += [f"export const {nome} = {{", f"  viewBox: '{viewbox}',", f"  transform: '{transform}',", "  paths: ["]
    linhas += [f"    '{d}'," for d in paths]
    linhas += ["  ],", "} as const", ""]

(raiz / "src/components/ui/marca-paths.ts").write_text("\n".join(linhas))
print("src/components/ui/marca-paths.ts")
