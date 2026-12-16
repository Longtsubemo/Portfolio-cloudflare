#!/usr/bin/env bash
# Downloads the Kokoro files the Lilt demo needs and puts them in R2.
# Usage: scripts/upload-model.sh --local   (for `wrangler pages dev`)
#        scripts/upload-model.sh --remote  (for the deployed site)
set -euo pipefail
target="${1:?pass --local or --remote}"
repo="onnx-community/Kokoro-82M-v1.0-ONNX"
# Pinned commit so a model update upstream can't silently change the demo.
rev="1939ad2a8e416c0acfeecc08a694d14ef25f2231"
bucket="portfolio-models"
files="config.json tokenizer.json tokenizer_config.json onnx/model_quantized.onnx
voices/af_heart.bin voices/af_bella.bin voices/am_michael.bin voices/am_fenrir.bin voices/bf_emma.bin voices/bm_george.bin"

cd "$(dirname "$0")/.."
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
for f in $files; do
  echo "== $f"
  mkdir -p "$tmp/$(dirname "$f")"
  curl -fL --retry 3 -o "$tmp/$f" "https://huggingface.co/$repo/resolve/$rev/$f"
  # Key keeps "main" because kokoro-js requests .../resolve/main/...
  npx wrangler r2 object put "$bucket/$repo/resolve/main/$f" --file "$tmp/$f" "$target"
done
