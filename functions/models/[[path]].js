// Streams model and voice files from the MODELS R2 bucket at /models/<key>.
// Keys mirror Hugging Face paths, e.g. onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main/config.json
export async function onRequest({ request, params, env }) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method not allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
  }
  const key = (params.path || []).join("/");
  const object = request.method === "HEAD" ? await env.MODELS.head(key) : await env.MODELS.get(key);
  if (!object) return new Response("Not found", { status: 404 });

  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set("etag", object.httpEtag);
  headers.set("content-length", String(object.size));
  headers.set("cache-control", "public, max-age=604800");
  return new Response(request.method === "HEAD" ? null : object.body, { headers });
}
