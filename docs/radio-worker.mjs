// Cloudflare's static asset service sends the whole file for Range requests.
// Only the demo tunes use this route. Each is less than one megabyte.
export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    if (response.status !== 200 || !response.headers.get("content-type")?.startsWith("audio/")) {
      return response;
    }
    const headers = new Headers(response.headers);
    headers.set("Accept-Ranges", "bytes");
    const range = request.headers.get("Range")?.match(/^bytes=(\d*)-(\d*)$/i);
    const validator = request.headers.get("If-Range");
    if (
      request.method !== "GET" ||
      !range ||
      !(range[1] || range[2]) ||
      (validator && validator !== headers.get("etag"))
    ) {
      // Multiple ranges and stale validators fall back to a normal response.
      return new Response(response.body, { headers });
    }

    const file = await response.blob();
    const size = file.size;
    const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(size - 1, Number(range[2])) : size - 1;
    headers.delete("Content-Length");
    if (start > end) {
      headers.set("Content-Range", "bytes */" + size);
      return new Response(null, { status: 416, headers });
    }
    headers.set("Content-Range", "bytes " + start + "-" + end + "/" + size);
    return new Response(file.slice(start, end + 1), { status: 206, headers });
  },
};
