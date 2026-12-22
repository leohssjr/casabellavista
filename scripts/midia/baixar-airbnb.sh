#!/usr/bin/env bash
# Baixa os originais do anúncio para midia/originais/ (fora do git).
set -euo pipefail
cd "$(dirname "$0")/../.."
mkdir -p midia/originais
while read -r n url; do
  [ -f "midia/originais/$n.jpg" ] || curl -sfL -A "Mozilla/5.0" "$url?im_w=2560" -o "midia/originais/$n.jpg"
done < scripts/midia/fontes-airbnb.txt
