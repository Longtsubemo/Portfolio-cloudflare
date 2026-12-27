# Portfolio site

Static site on Cloudflare Pages, plus the Lilt browser demo. No build step.

- `public/`: the site. `index.html` is the project list; `lilt/` is the text-to-speech demo.
- `public/vendor/`: kokoro-js 1.2.1 (`kokoro.web.js`) and the matching ONNX Runtime wasm from `@huggingface/transformers` 3.5.1. They're self-hosted so the page doesn't load anything from a CDN.
- `functions/models/[[path]].js`: a Pages Function that serves model and voice files from the R2 bucket `portfolio-models` at `/models/...`.
- `old-address/`: redirects the old `portfolio-ce1.pages.dev` address here. It is the only thing deployed to the old Pages project, `portfolio`.
- `scripts/upload-model.sh`: downloads the pinned Kokoro files (92 MB q8 model, 6 voices) and puts them in R2.

## How the demo loads the model

kokoro-js requests files from `huggingface.co`, and the voice URL is hard-coded. `public/lilt/worker.js` rewrites those requests to `/models/...`, so everything comes from our own domain. The model runs in a Web Worker, single-threaded (see the comment in `public/_headers`).

## Run locally

```bash
bash scripts/upload-model.sh --local      # once; fills the local R2 emulator
npx wrangler pages dev public --r2 MODELS=portfolio-models
```

Open http://localhost:8788. The `--r2` flag is needed because wrangler 4.174 did not pick up `wrangler.jsonc` in local dev in testing.

## Deploy (free plan)

```bash
npx wrangler login
npx wrangler r2 bucket create portfolio-models
bash scripts/upload-model.sh --remote
npx wrangler pages project create longtsubemo --production-branch main
npx wrangler pages deploy public --project-name longtsubemo
```

Then in the dashboard: **Workers & Pages → longtsubemo → Settings → Bindings → Add → R2 bucket**, name `MODELS`, bucket `portfolio-models`, and redeploy. Check that `https://<site>/models/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main/config.json` returns JSON.

Cost: R2 storage is about 92 MB (free tier is 10 GB) and R2 egress is free. Each model file request is one Pages Function call (free tier is 100,000 a day), and a visitor makes about 5.

## Measured in testing

Local `wrangler pages dev` in the Claude desktop app's browser pane, i7-11800H:

| | |
|---|---|
| Model load (cached) | 1.3–1.7 s |
| Click → first audio, short first sentence | 1.7 s |
| Click → first audio, 20-word first sentence | 8.2 s |
| Speed | 0.5–0.6× real time |

That's slower than the native app (3.5× real time) because it's single-threaded WebAssembly. The page says so.
