// MCP JSON-RPC handling, independent of transport. stdio.ts and http.ts both use it.

export interface ToolDef {
  description: string;
  inputSchema: Record<string, unknown>;
  run: (args: any) => unknown | Promise<unknown>;
}

export class ToolError extends Error {
  code: string;
  constructor(code: string, msg: string) { super(msg); this.code = code; }
}

export interface ServerSpec { name: string; version: string; instructions: string; tools: Record<string, ToolDef> }

const SUPPORTED = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];

/** Returns a function that answers one JSON-RPC message (null for notifications). */
export function createHandler(spec: ServerSpec) {
  async function call(name: string, args: any) {
    const tool = spec.tools[name];
    try {
      if (!tool) throw new ToolError("UNKNOWN_TOOL", `Unknown tool ${name}`);
      const out = await tool.run(args ?? {});
      return { content: [{ type: "text", text: typeof out === "string" ? out : JSON.stringify(out, null, 2) }] };
    } catch (e: any) {
      return { content: [{ type: "text", text: JSON.stringify({ error: e.code || "ERROR", message: e.message }) }], isError: true };
    }
  }

  return async function handle(msg: any): Promise<unknown | null> {
    if (!msg || typeof msg !== "object" || msg.jsonrpc !== "2.0") return { jsonrpc: "2.0", id: msg?.id ?? null, error: { code: -32600, message: "Invalid request" } };
    if (msg.id === undefined || msg.id === null) return null; // notification
    const ok = (result: unknown) => ({ jsonrpc: "2.0", id: msg.id, result });
    switch (msg.method) {
      case "initialize": {
        const asked = msg.params?.protocolVersion;
        return ok({ protocolVersion: SUPPORTED.includes(asked) ? asked : SUPPORTED[1], capabilities: { tools: {} },
          serverInfo: { name: spec.name, version: spec.version }, instructions: spec.instructions });
      }
      case "ping": return ok({});
      case "tools/list":
        return ok({ tools: Object.entries(spec.tools).map(([name, t]) => ({ name, description: t.description, inputSchema: t.inputSchema })) });
      case "tools/call": return ok(await call(msg.params?.name, msg.params?.arguments));
      default: return { jsonrpc: "2.0", id: msg.id, error: { code: -32601, message: `Method not found: ${msg.method}` } };
    }
  };
}
