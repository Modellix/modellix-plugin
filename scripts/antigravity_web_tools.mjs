import { createInterface } from "node:readline";
import { Readable } from "node:stream";
import { pathToFileURL } from "node:url";

const upstreamUrl = "https://tool.modellix.ai/mcp";
const upstreamNames = new Map([
  ["modellix_web_search", "modellix-ai/web-search"],
  ["modellix_web_fetch", "modellix-ai/web-fetch"],
]);
const localNames = new Map(
  Array.from(upstreamNames, ([localName, upstreamName]) => [upstreamName, localName]),
);

function rpcError(id, code, message) {
  return { jsonrpc: "2.0", id, error: { code, message } };
}

async function readReply(response, id) {
  const contentType = response.headers.get("Content-Type") ?? "";
  if (!contentType.startsWith("text/event-stream")) {
    return response.json();
  }

  const source = Readable.fromWeb(response.body);
  const lines = createInterface({ input: source, crlfDelay: Infinity });
  let data = [];
  try {
    for await (const line of lines) {
      if (line.startsWith("data:")) {
        data.push(line.slice(5).trimStart());
      } else if (line === "" && data.length > 0) {
        const reply = JSON.parse(data.join("\n"));
        if (reply.id === id) {
          return reply;
        }
        data = [];
      }
    }
  } finally {
    lines.close();
    source.destroy();
  }
  throw new Error("No Web Tools response for the request");
}

export function createWebToolsBridge(authorization, request = fetch) {
  return async (message) => {
    // The Web Tools endpoint is stateless and requires no initialization notification.
    if (!Object.hasOwn(message, "id")) {
      return;
    }
    const { id, method, params } = message;
    if (method === "ping") {
      return { jsonrpc: "2.0", id, result: {} };
    }

    let upstreamMessage = message;
    switch (method) {
      case "initialize":
      case "tools/list":
        break;
      case "tools/call": {
        const name = upstreamNames.get(params?.name);
        if (!name) {
          return rpcError(id, -32602, "Unknown Modellix Web Tools tool");
        }
        upstreamMessage = { ...message, params: { ...params, name } };
        break;
      }
      default:
        return rpcError(id, -32601, "Method not found");
    }

    try {
      const response = await request(upstreamUrl, {
        method: "POST",
        headers: {
          Authorization: authorization,
          Accept: "application/json, text/event-stream",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(upstreamMessage),
        redirect: "error",
        signal: AbortSignal.timeout(170_000),
      });
      if (!response.ok) {
        await response.body?.cancel();
        return rpcError(id, -32000, "Modellix Web Tools returned HTTP " + response.status);
      }
      const reply = await readReply(response, id);
      if (reply.id !== id) {
        return rpcError(id, -32000, "Unexpected response from Modellix Web Tools");
      }
      if (method === "tools/list" && Array.isArray(reply.result?.tools)) {
        reply.result.tools = reply.result.tools.flatMap((tool) => {
          const name = localNames.get(tool.name);
          return name ? [{ ...tool, name }] : [];
        });
      }
      return reply;
    } catch {
      return rpcError(id, -32000, "Could not complete the Modellix Web Tools request");
    }
  };
}

async function main() {
  const authorization = process.env.MODELLIX_WEB_TOOLS_AUTHORIZATION;
  if (!authorization || !/^Bearer \S+$/.test(authorization) || authorization.includes("$" + "{")) {
    console.error("Configure the Modellix API key in the Antigravity plugin settings.");
    process.exitCode = 1;
    return;
  }
  const handleMessage = createWebToolsBridge(authorization);
  for await (const line of createInterface({ input: process.stdin, crlfDelay: Infinity })) {
    let message;
    try {
      message = JSON.parse(line);
    } catch {
      console.log(JSON.stringify(rpcError(null, -32700, "Invalid JSON")));
      continue;
    }
    if (!message || typeof message.method !== "string") {
      console.log(JSON.stringify(rpcError(message?.id ?? null, -32600, "Invalid request")));
      continue;
    }
    const reply = await handleMessage(message);
    if (reply) {
      console.log(JSON.stringify(reply));
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
