import fs from "node:fs";
import path from "node:path";
import * as p from "@clack/prompts";
import pc from "picocolors";
import { detectProject } from "../detect.js";
import { TEMPLATES, type ArchId } from "../templates.js";
import { writeConfig, type FileMode } from "../config.js";
import { createPlaceholderFile } from "../utils.js";

export async function runInit() {
  p.intro(
    pc.bgCyan(pc.black(" dirkit init ")) + "  Initialize project structure",
  );

  const project = detectProject();

  const frameworkLabel =
    project.framework === "nextjs"
      ? pc.green("Next.js")
      : project.framework === "vite"
        ? pc.magenta("Vite")
        : pc.yellow("Unknown (Generic)");

  p.note(
    `Detected framework: ${frameworkLabel}\n` +
      `src directory: ${project.hasSrcDir ? pc.green("Yes") : pc.yellow("No")}\n` +
      `TypeScript: ${project.isTypeScript ? pc.green("Yes") : pc.yellow("No")}`,
    "Current Project Status",
  );

  const arch = await p.select({
    message: "Which directory structure would you like to generate?",
    options: TEMPLATES.map((t) => ({
      value: t.id,
      label: t.label,
      hint: t.hint,
    })),
  });

  if (p.isCancel(arch)) {
    p.cancel("Operation cancelled.");
    process.exit(0);
  }

  const defaultBase = project.hasSrcDir ? "src" : ".";
  const baseDir = await p.text({
    message: "Where should the directories be created?",
    placeholder: defaultBase,
    defaultValue: defaultBase,
  });

  if (p.isCancel(baseDir)) {
    p.cancel("Operation cancelled.");
    process.exit(0);
  }

  const fileMode = await p.select({
    message: "Which file should be created inside each directory?",
    options: [
      {
        value: "gitkeep",
        label: ".gitkeep",
        hint: "Keep empty directories tracked in Git",
      },
      {
        value: "index",
        label: project.isTypeScript ? "index.ts" : "index.js",
        hint: "For barrel exports",
      },
      {
        value: "none",
        label: "None",
        hint: "Create empty directories only",
      },
    ],
  });

  if (p.isCancel(fileMode)) {
    p.cancel("Operation cancelled.");
    process.exit(0);
  }

  const selectedTemplate = TEMPLATES.find((t) => t.id === (arch as ArchId))!;
  const targetRoot = path.resolve(project.rootDir, baseDir);

  const s = p.spinner();
  s.start("Creating directories and config...");

  let createdCount = 0;
  let skippedCount = 0;

  for (const dir of selectedTemplate.dirs) {
    const fullPath = path.join(targetRoot, dir);

    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
      createdCount++;
    } else {
      skippedCount++;
    }

    createPlaceholderFile(fullPath, fileMode as FileMode, project.isTypeScript);
  }

  // Save generators to dirkit.config.json so `dirkit add` knows the exact pattern
  const generatorsConfig: Record<
    string,
    { basePath: string; subDirs: string[] }
  > = {};
  for (const [key, gen] of Object.entries(selectedTemplate.generators)) {
    generatorsConfig[key] = {
      basePath: gen.basePath,
      subDirs: gen.subDirs,
    };
  }

  writeConfig(
    {
      architecture: selectedTemplate.id,
      baseDir,
      fileMode: fileMode as FileMode,
      typescript: project.isTypeScript,
      generators: generatorsConfig,
    },
    project.rootDir,
  );

  s.stop("Project structure initialized successfully!");

  const firstGen = Object.keys(selectedTemplate.generators)[0];
  p.note(
    `${pc.green("Created:")} ${createdCount} director${createdCount === 1 ? "y" : "ies"}\n` +
      `${pc.yellow("Skipped (existed):")} ${skippedCount} director${skippedCount === 1 ? "y" : "ies"}\n` +
      `${pc.cyan("Config saved:")} dirkit.config.json\n` +
      `${pc.dim("Tip:")} Run ${pc.bold(`dirkit add ${firstGen} <name>`)} anytime to scaffold new modules!`,
    "Summary",
  );

  p.outro("All set! 🚀");
}
