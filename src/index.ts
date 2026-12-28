#!/usr/bin/env node
import * as p from "@clack/prompts";
import pc from "picocolors";
import { runInit } from "./commands/init.js";
import { runAdd } from "./commands/add.js";

async function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  if (!command || command === "init") {
    console.clear();
    await runInit();
  } else if (command === "add") {
    await runAdd(args[1], args[2]);
  } else if (command === "--help" || command === "-h") {
    console.log(`
${pc.bgCyan(pc.black(" dirkit "))}  Quick modular project structure CLI

${pc.bold("Usage:")}
  dirkit                  Initialize project structure & create dirkit.config.json
  dirkit init             Same as above
  dirkit add              Interactively add a new module (feature, component, slice, etc.)
  dirkit add <type> <name> Directly scaffold a module (e.g. dirkit add feature dashboard)
`);
  } else {
    p.log.error(
      `Unknown command: ${pc.red(command)}. Run ${pc.cyan("dirkit --help")} for usage.`,
    );
    process.exit(1);
  }
}

main().catch((err) => {
  p.log.error(err.message);
  process.exit(1);
});
