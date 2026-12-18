// Some Windows machines block Next's native SWC binary (Application Control policy).
// Copy the WebAssembly build to where Next looks for it so `next dev --webpack` / `next build --webpack` work.
import { cpSync, existsSync, mkdirSync } from "node:fs";
const src = "node_modules/@next/swc-wasm-nodejs";
if (existsSync(src)) {
  mkdirSync("node_modules/next/wasm/@next", { recursive: true });
  cpSync(src, "node_modules/next/wasm/@next/swc-wasm-nodejs", { recursive: true });
}
