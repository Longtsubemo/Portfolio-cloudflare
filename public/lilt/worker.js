// Runs Kokoro in a worker so generation never blocks the page.
// Model + voices come from our own /models/ route (R2), not huggingface.co.
// kokoro-js hard-codes the Hugging Face URL for voice files, so we rewrite it at fetch time.
const HF = "https://huggingface.co/";
const realFetch = self.fetch.bind(self);
self.fetch = (input, init) => {
  const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  return realFetch(url.startsWith(HF) ? "/models/" + url.slice(HF.length) : input, init);
};

// Not a top-level await: the message handler must exist before the 2 MB bundle finishes
// loading, or a click during that time is dropped.
const kokoro = import("/vendor/kokoro.web.js").then((m) => {
  m.env.wasmPaths = "/vendor/"; // self-hosted runtime, no CDN
  return m;
});

let loading = null; // one shared load, even if Speak is pressed again mid-download
let runId = 0;

self.onmessage = async ({ data }) => {
  if (data.type === "stop") { runId++; return; }
  const myRun = ++runId;
  try {
    const start = performance.now();
    const { KokoroTTS, TextSplitterStream } = await kokoro;
    loading ??= KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", {
      dtype: "q8",
      device: "wasm",
      progress_callback: (p) => {
        if (p.status === "progress" && p.file.endsWith(".onnx")) self.postMessage({ run: data.run, type: "progress", loaded: p.loaded, total: p.total });
      },
    }).then((tts) => ({ tts, seconds: (performance.now() - start) / 1000 }), (err) => { loading = null; throw err; }); // allow a retry after a failed download
    const { tts, seconds } = await loading;
    if (myRun !== runId || data.type === "load") return;
    self.postMessage({ run: data.run, type: "loaded", seconds });
    // kokoro-js 1.2.1 never closes the splitter it makes for a plain string, so the last
    // sentence never flushes and the loop hangs. Passing our own closed splitter avoids that.
    // A long first sentence is cut at its first comma, so sound starts sooner.
    const cut = /^[^.!?\n]{15,}?[,;:]\s/.exec(data.text)?.[0].length ?? 0;
    for (const part of [data.text.slice(0, cut), data.text.slice(cut)].filter(Boolean)) {
      const splitter = new TextSplitterStream();
      splitter.push(part);
      splitter.close();
      for await (const { audio } of tts.stream(splitter, { voice: data.voice })) {
        if (myRun !== runId) return; // stopped or superseded
        self.postMessage({ run: data.run, type: "chunk", samples: audio.audio, rate: audio.sampling_rate }, [audio.audio.buffer]);
      }
    }
    if (myRun === runId) self.postMessage({ run: data.run, type: "done" });
  } catch (err) {
    if (myRun === runId) self.postMessage({ run: data.run, type: "error", message: err.message });
  }
};
