import assert from "node:assert/strict";
import test from "node:test";
import worker from "../docs/radio-worker.mjs";

const source = "0123456789";
const etag = '"v1"';
async function audio(range, options = {}) {
  const request = new Request("https://example.com/radio/0.wav", {
    method: options.method,
    headers: { Range: range, ...options.headers },
  });
  return worker.fetch(request, {
    ASSETS: {
      fetch() {
        return new Response(options.method === "HEAD" ? null : source, {
          headers: { "Content-Type": "audio/wav", "Content-Length": "10", ETag: etag },
        });
      },
    },
  });
}

test("audio ranges cover a probe, a middle seek, an open end, and the last few bytes", async () => {
  for (const [range, part, span] of [
    ["0-1", "01", "0-1"],
    ["3-5", "345", "3-5"],
    ["8-", "89", "8-9"],
    ["-3", "789", "7-9"],
    ["7-25", "789", "7-9"],
    ["-12", source, "0-9"],
  ]) {
    const response = await audio("bytes=" + range, { headers: { "If-Range": etag } });
    assert.equal(response.status, 206);
    assert.equal(response.headers.get("content-type"), "audio/wav");
    assert.equal(response.headers.get("content-range"), "bytes " + span + "/10");
    assert.equal(await response.text(), part);
  }
});

test("invalid or unsupported requests never return an incorrect audio fragment", async () => {
  for (const range of ["10-", "9-2", "-0", "100-500"]) {
    const response = await audio("bytes=" + range);
    assert.equal(response.status, 416);
    assert.equal(response.headers.get("content-range"), "bytes */10");
    assert.equal(await response.text(), "");
  }
  for (const range of ["items=1-4", "bytes=2-3,7-8", "bytes=-", "bytes=x-3"]) {
    const response = await audio(range);
    assert.equal(response.status, 200);
    assert.equal(await response.text(), source);
  }
  const stale = await audio("bytes=1-2", { headers: { "If-Range": '"v0"' } });
  assert.equal(await stale.text(), source);
  const head = await audio("bytes=0-3", { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.equal(head.headers.get("accept-ranges"), "bytes");
  assert.equal(await head.text(), "");
  const missing = new Response("Missing", { status: 404 });
  const result = await worker.fetch(new Request("https://example.com/radio/unknown.wav"), {
    ASSETS: { fetch: () => missing },
  });
  assert.equal(result, missing);
});
