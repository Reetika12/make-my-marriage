import assert from "node:assert/strict";
import { test } from "node:test";
import { brotliCompressSync, deflateSync, gzipSync } from "node:zlib";
import request from "supertest";
import { app } from "../app.js";

test("health matches the approved contract without external infrastructure", async () => {
  const response = await request(app).get("/api/v1/health").expect(200);

  assert.deepEqual(response.body, { success: true, data: { status: "ok" } });
  assert.equal(response.headers["cache-control"], "no-store");
  const requestId = response.headers["x-request-id"];
  assert.ok(typeof requestId === "string");
  assert.match(requestId, /^[a-f0-9-]{36}$/);
  assert.equal(response.headers["x-powered-by"], undefined);
  assert.equal(response.headers["x-content-type-options"], "nosniff");
});

test("request correlation IDs are generated independently of untrusted headers", async () => {
  const response = await request(app)
    .get("/api/v1/health")
    .set("X-Request-Id", "untrusted-input")
    .expect(200);

  assert.notEqual(response.headers["x-request-id"], "untrusted-input");
});

test("unknown routes return a safe JSON error with the same request ID", async () => {
  const response = await request(app).get("/api/v1/missing").expect(404);

  assert.deepEqual(response.body, {
    success: false,
    error: {
      code: "NOT_FOUND",
      message: "The requested resource was not found.",
    },
    requestId: response.headers["x-request-id"],
  });
});

test("malformed JSON is normalized without echoing request content", async () => {
  const response = await request(app)
    .post("/api/v1/health")
    .set("Content-Type", "application/json")
    .send('{"private":"do-not-echo"')
    .expect(400);

  assert.equal(response.body.error.code, "INVALID_REQUEST");
  assert.equal(JSON.stringify(response.body).includes("do-not-echo"), false);
});

for (const [encoding, compress] of [
  ["gzip", gzipSync],
  ["deflate", deflateSync],
  ["br", brotliCompressSync],
] as const) {
  test(`invalid ${encoding} bodies return a sanitized client error`, async () => {
    const compressedRequest = request(app)
      .post("/api/v1/health")
      .set("Content-Type", "application/json")
      .set("Content-Encoding", encoding);
    // Write raw bytes so Supertest does not JSON-serialize the Buffer.
    compressedRequest.write(Buffer.from("private-invalid-compressed-body"));
    const response = await compressedRequest.expect(400);

    assert.deepEqual(response.body, {
      success: false,
      error: { code: "INVALID_REQUEST", message: "Request body is invalid." },
      requestId: response.headers["x-request-id"],
    });
    assert.equal(response.headers["cache-control"], "no-store");
  });

  test(`valid ${encoding} JSON reaches normal routing`, async () => {
    const compressedRequest = request(app)
      .post("/api/v1/health")
      .set("Content-Type", "application/json")
      .set("Content-Encoding", encoding);
    compressedRequest.write(compress(Buffer.from("{}")));
    const response = await compressedRequest.expect(404);

    assert.equal(response.body.error.code, "NOT_FOUND");
  });
}

test("decompressed JSON bodies still enforce the size limit", async () => {
  const compressedRequest = request(app)
    .post("/api/v1/health")
    .set("Content-Type", "application/json")
    .set("Content-Encoding", "gzip");
  compressedRequest.write(
    gzipSync(Buffer.from(JSON.stringify({ content: "x".repeat(128 * 1024) }))),
  );
  const response = await compressedRequest.expect(413);

  assert.equal(response.body.error.code, "PAYLOAD_TOO_LARGE");
});

test("JSON bodies over the documented limit return a safe 413 response", async () => {
  const response = await request(app)
    .post("/api/v1/health")
    .send({ content: "x".repeat(128 * 1024) })
    .expect(413);

  assert.equal(response.body.error.code, "PAYLOAD_TOO_LARGE");
});
