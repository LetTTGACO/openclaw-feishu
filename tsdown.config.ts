import { defineConfig } from "tsdown";

// All top-level *.ts files are entry points: index.ts is the runtime entry,
// setup-entry.ts the setup entry, and the *-api.ts files are loaded at runtime
// via loadBundledEntryExportSync(import.meta.url, { specifier: "./<name>.js" }).
// Each must be emitted as its own dist/<name>.js so the specifiers resolve.
export default defineConfig({
  entry: [
    "index.ts",
    "setup-entry.ts",
    "api.ts",
    "channel-entry.ts",
    "channel-plugin-api.ts",
    "contract-api.ts",
    "legacy-state-migrations-api.ts",
    "runtime-api.ts",
    "runtime-setter-api.ts",
    "secret-contract-api.ts",
    "security-contract-api.ts",
    "session-binding-contract-api.ts",
    "session-key-api.ts",
    "setup-api.ts",
    "subagent-hooks-api.ts",
  ],
  format: "esm",
  target: "node22",
  platform: "node",
  clean: true,
  outDir: "dist",
  dts: false,
  // Source uses loadBundledEntryExportSync(import.meta.url, { specifier: "./api.js" })
  // with hard-coded ".js" specifiers. Emit ".js" (ESM via package.json type:module)
  // so those specifiers resolve. Do NOT switch to ".mjs" — the specifiers would break.
  outExtensions: () => ({ js: ".js" }),
  deps: {
    // Never bundle runtime deps or the openclaw host — they resolve from the
    // host's node_modules (openclaw peer) or the plugin's installed deps.
    neverBundle: [
      /^openclaw(\/.*)?$/,
      /^@openclaw\//,
      /^@larksuiteoapi\//,
      /^@sinclair\//,
      "typebox",
      "image-size",
      "zod",
      /^node:/,
    ],
  },
});
