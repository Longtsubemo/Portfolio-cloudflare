const $ = (id) => document.getElementById(id);
const speakBtn = $("speak"), stopBtn = $("stop"), status = $("status"), progress = $("progress");

let worker = null; // started on the first Speak: the home page frames this page, and the engine is a 2 MB download
let run = 0, audioCtx = null, loaded = false, clickAt = 0, nextStart = 0, audioSeconds = 0, first = true;

function startEngine() {
  worker = new Worker("/lilt/worker.js", { type: "module" });
  worker.onmessage = onMessage;
  worker.onerror = (e) => finish("The speech engine failed to start: " + e.message);
}

function finish(message) {
  status.textContent = message;
  progress.hidden = true;
  speakBtn.disabled = false;
  stopBtn.disabled = true;
}

function onMessage({ data }) {
  // Ignore late messages from a stopped run. Download progress is shared by all runs,
  // so show it whenever something is running.
  if (data.type === "progress" ? stopBtn.disabled : data.run !== run) return;
  switch (data.type) {
    case "progress":
      progress.hidden = false;
      progress.value = (100 * data.loaded) / data.total;
      status.textContent = `Downloading model… ${Math.round(data.loaded / 1e6)} of ${Math.round(data.total / 1e6)} MB`;
      break;
    case "loaded":
      loaded = true;
      progress.hidden = true;
      if ($("m-load").textContent === "–") $("m-load").textContent = data.seconds.toFixed(1) + " s"; // keep the first load; reloads after Stop come from the cache
      clickAt = performance.now(); // time to first audio is measured from when the model is ready
      status.textContent = "Generating…";
      break;
    case "chunk": {
      if (!audioCtx) return;
      const buf = audioCtx.createBuffer(1, data.samples.length, data.rate);
      buf.copyToChannel(data.samples, 0);
      const src = audioCtx.createBufferSource();
      src.buffer = buf;
      src.connect(audioCtx.destination);
      nextStart = Math.max(nextStart, audioCtx.currentTime);
      src.start(nextStart);
      nextStart += buf.duration;
      audioSeconds += buf.duration;
      if (first) {
        first = false;
        $("m-first").textContent = ((performance.now() - clickAt) / 1000).toFixed(2) + " s";
        status.textContent = "Playing; later sentences are still generating…";
      }
      break;
    }
    case "done": {
      const genSeconds = (performance.now() - clickAt) / 1000;
      $("m-rtf").textContent = (audioSeconds / genSeconds).toFixed(1) + "×";
      finish(`Done: ${audioSeconds.toFixed(1)} s of audio generated in ${genSeconds.toFixed(1)} s.`);
      break;
    }
    case "error":
      finish("Something went wrong: " + data.message);
      break;
  }
}

speakBtn.addEventListener("click", () => {
  const text = $("text").value.trim();
  if (!text) { status.textContent = "Type some text first."; return; }
  if (!worker) startEngine();
  speakBtn.disabled = true;
  stopBtn.disabled = false;
  audioCtx?.close();
  audioCtx = new AudioContext(); // created on the click so browsers allow playback
  nextStart = 0; audioSeconds = 0; first = true;
  $("m-first").textContent = $("m-rtf").textContent = "–"; // the last run's numbers
  clickAt = performance.now();
  status.textContent = loaded ? "Generating…" : "Loading model…";
  worker.postMessage({ type: "speak", run: ++run, text, voice: $("voice").value });
});

stopBtn.addEventListener("click", () => {
  run++;
  if (loaded) {
    // The engine can't hear a message while it generates, so end it and get a fresh one ready.
    worker.terminate();
    loaded = false;
    startEngine();
    worker.postMessage({ type: "load" });
  } else {
    worker.postMessage({ type: "stop" }); // keep a download that is under way
  }
  audioCtx?.close();
  audioCtx = null;
  finish("Stopped.");
});
