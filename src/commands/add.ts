import fs from "node:fs";
import path from "node:path";
import * as p from "@clack/prompts";
import pc from "picocolors";
import { readConfig } from "../config.js";
import { TEMPLATES } from "../templates.js";
import { createPlaceholderFile, toKebabCase, toPascalCase } from "../utils.js";

export async function runAdd(rawType?: string, rawName?: string) {
  p.intro(pc.bgCyan(pc.black(" dirkit add ")) + "  Scaffold a new module");

  const config = readConfig();
  if (!config) {
    p.log.error(
      `No ${pc.bold("dirkit.config.json")} found in this directory.\n` +
        `Run ${pc.cyan("dirkit init")} first to initialize your architecture.`,
    );
    process.exit(1);
  }

  const template = TEMPLATES.find((t) => t.id === config.architecture);
  const availableTypes = Object.keys(config.generators);

  if (availableTypes.length === 0) {
    p.log.error("No generators defined in dirkit.config.json.");
    process.exit(1);
  }

  // 1. Resolve module type
  let moduleType = rawType?.toLowerCase();
  if (!moduleType || !config.generators[moduleType]) {
    if (rawType && !config.generators[moduleType!]) {
      p.log.warn(
        `Unknown module type "${rawType}". Available types: ${availableTypes.join(", ")}`,
      );
    }

    const selected = await p.select({
      message: "What would you like to add?",
      options: availableTypes.map((key) => ({
        value: key,
        label: template?.generators[key]?.label ?? toPascalCase(key),
        hint:
          template?.generators[key]?.hint ??
          `Create in ${config.generators[key].basePath}`,
      })),
    });

    if (p.isCancel(selected)) {
      p.cancel("Operation cancelled.");
      process.exit(0);
    }
    moduleType = selected as string;
  }

  // 2. Resolve module name
  let moduleName = rawName;
  if (!moduleName) {
    const input = await p.text({
      message: `Enter the name for the new ${moduleType}:`,
      placeholder: "dashboard",
      validate(value) {
        if (!value || !value.trim()) return "Name cannot be empty.";
      },
    });

    if (p.isCancel(input)) {
      p.cancel("Operation cancelled.");
      process.exit(0);
    }
    moduleName = input as string;
  }

  const folderName = toKebabCase(moduleName);
  const generator = config.generators[moduleType];
  const moduleRoot = path.resolve(
    process.cwd(),
    config.baseDir,
    generator.basePath,
    folderName,
  );

  if (fs.existsSync(moduleRoot)) {
    p.log.warn(`Directory already exists: ${pc.yellow(moduleRoot)}`);
    p.outro("Nothing was overwritten.");
    process.exit(0);
  }

  const s = p.spinner();
  s.start(`Creating ${moduleType} "${folderName}"...`);

  fs.mkdirSync(moduleRoot, { recursive: true });
  createPlaceholderFile(moduleRoot, config.fileMode, config.typescript);

  const createdSubDirs: string[] = [];
  for (const sub of generator.subDirs) {
    const subPath = path.join(moduleRoot, sub);
    fs.mkdirSync(subPath, { recursive: true });
    createPlaceholderFile(subPath, config.fileMode, config.typescript);
    createdSubDirs.push(sub);
  }

  s.stop(`Created ${moduleType} "${folderName}" successfully!`);

  const treeLines =
    createdSubDirs.length > 0
      ? createdSubDirs.map((sub) => `  ├── ${sub}/`).join("\n")
      : `  └── ${config.fileMode === "none" ? "(empty)" : config.fileMode === "gitkeep" ? ".gitkeep" : config.typescript ? "index.ts" : "index.js"}`;

  p.note(
    `${pc.cyan(`${config.baseDir}/${generator.basePath}/${folderName}/`)}\n${treeLines}`,
    "Generated Structure",
  );

  p.outro("Done! 🚀");
}
