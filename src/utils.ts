import fs from "node:fs";
import path from "node:path";
import type { FileMode } from "./config.js";

export function toKebabCase(str: string): string {
  return str
    .trim()
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    .replace(/[\s_]+/g, "-")
    .toLowerCase();
}

export function toPascalCase(str: string): string {
  return toKebabCase(str)
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

export function createPlaceholderFile(
  dirPath: string,
  fileMode: FileMode,
  isTypeScript: boolean,
) {
  if (fileMode === "gitkeep") {
    const keepFile = path.join(dirPath, ".gitkeep");
    if (!fs.existsSync(keepFile)) {
      fs.writeFileSync(keepFile, "");
    }
  } else if (fileMode === "index") {
    const ext = isTypeScript ? "ts" : "js";
    const indexFile = path.join(dirPath, `index.${ext}`);
    if (!fs.existsSync(indexFile)) {
      fs.writeFileSync(indexFile, "// Export modules here\n");
    }
  }
}
