import assert from "node:assert/strict";
import test from "node:test";
import { createWebToolsBridge } from "../scripts/antigravity_web_tools.mjs";

const authorization = "Bearer fixture-credential";
const version = "2025-06-18";

function rpc(id, method, params) {
  return { jsonrpc: "2.0", id, method, params };
}

test("Antigravity uses valid Web Tools names and preserves tool arguments", async () => {
  const calls = [];
  const bridge = createWebToolsBridge(authorization, async (url, options) => {
    assert.equal(url, "https://tool.modellix.ai/mcp");
    assert.equal(options.method, "POST");
    assert.equal(options.headers.Authorization, authorization);
    assert.equal(options.redirect, "error");
    const message = JSON.parse(options.body);
    calls.push(message);
    const inputSchema = { type: "object", properties: {} };
    const replies = {
      initialize: { protocolVersion: version, capabilities: { tools: {} } },
      "tools/list": {
        tools: [
          { name: "modellix-ai/web-search", inputSchema },
          { name: "modellix-ai/web-fetch", inputSchema },
        ],
      },
      "tools/call": { content: [{ type: "text", text: "fixture result" }] },
    };
    return new Response(
      JSON.stringify({ jsonrpc: "2.0", id: message.id, result: replies[message.method] }),
      { headers: { "Content-Type": "application/json" } },
    );
  });

  assert.equal((await bridge(rpc(1, "server/discover", {}))).error.code, -32601);
  assert.equal((await bridge(rpc(2, "initialize", { protocolVersion: version }))).result.protocolVersion, version);
  assert.equal(await bridge({ jsonrpc: "2.0", method: "notifications/initialized" }), undefined);
  const list = await bridge(rpc(3, "tools/list", {}));
  assert.deepEqual(list.result.tools.map((tool) => tool.name), [
    "modellix_web_search",
    "modellix_web_fetch",
  ]);
  assert.equal(list.result.tools[0].inputSchema.type, "object");

  const query = { query: "test search" };
  const urls = { urls: ["https://example.com/"] };
  assert.equal((await bridge(rpc(4, "tools/call", { name: "modellix_web_search", arguments: query }))).result.content[0].text, "fixture result");
  await bridge(rpc(5, "tools/call", { name: "modellix_web_fetch", arguments: urls }));
  assert.deepEqual(calls.slice(2).map((call) => call.params), [
    { name: "modellix-ai/web-search", arguments: query },
    { name: "modellix-ai/web-fetch", arguments: urls },
  ]);
  assert.equal((await bridge(rpc(6, "tools/call", { name: "other" }))).error.code, -32602);
  assert.equal(calls.length, 4);
});

test("an upstream failure does not retry a Web Tools call or expose its response body", async () => {
  let callCount = 0;
  const bridge = createWebToolsBridge(authorization, async () => {
    callCount++;
    return new Response("fixture response body", { status: 502 });
  });
  const result = await bridge(rpc(1, "tools/call", { name: "modellix_web_fetch" }));
  assert.equal(result.error.message, "Modellix Web Tools returned HTTP 502");
  assert.equal(callCount, 1);
});

test("a streamed tool list is adapted when the upstream sends SSE", async () => {
  const reply = { jsonrpc: "2.0", id: 1, result: { tools: [{ name: "modellix-ai/web-fetch" }] } };
  const bridge = createWebToolsBridge(authorization, async () => new Response(
    "event: message\ndata: " + JSON.stringify(reply) + "\n\n",
    { headers: { "Content-Type": "text/event-stream" } },
  ));
  assert.equal((await bridge(rpc(1, "tools/list", {}))).result.tools[0].name, "modellix_web_fetch");
});
