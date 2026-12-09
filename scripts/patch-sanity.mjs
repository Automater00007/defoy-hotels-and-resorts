// Small workaround for sanity-io/sanity#13924: Portable Text block dialogs
// collapse while typing. Patches the compiled studio bundle after install.
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const file = "node_modules/sanity/lib/index.js";
if (!existsSync(file)) {
  console.log("patch-sanity: sanity not installed, skipping");
  process.exit(0);
}

const src = readFileSync(file, "utf8");
const oldStr = "      } else\n        handleSetOpenPath(pathFor(nextFocusPath_0.slice(0, -1)));";
const newStr = "      } else if (nextFocusPath_0.toString() !== openPath.toString())\n        handleSetOpenPath(pathFor(nextFocusPath_0.slice(0, -1)));";

if (src.includes(newStr)) {
  console.log("patch-sanity: already applied");
  process.exit(0);
}
if (!src.includes(oldStr)) {
  console.warn("patch-sanity: target pattern not found; skipping");
  process.exit(0);
}
writeFileSync(file, src.replace(oldStr, newStr, 1), "utf8");
console.log("patch-sanity: applied");
