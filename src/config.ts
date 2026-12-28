import fs from "node:fs";
import path from "node:path";
import type { ArchId } from "./templates.js";

export type FileMode = "gitkeep" | "index" | "none";

export interface DirkitConfig {
  architecture: ArchId;
  baseDir: string;
  fileMode: FileMode;
  typescript: boolean;
  generators: Record<
    string,
    {
      basePath: string;
      subDirs: string[];
    }
  >;
}

const CONFIG_FILENAME = "dirkit.config.json";

export function getConfigPath(cwd: string = process.cwd()): string {
  return path.join(cwd, CONFIG_FILENAME);
}

export function configExists(cwd: string = process.cwd()): boolean {
  return fs.existsSync(getConfigPath(cwd));
}

export function readConfig(cwd: string = process.cwd()): DirkitConfig | null {
  const configPath = getConfigPath(cwd);
  if (!fs.existsSync(configPath)) return null;

  try {
    return JSON.parse(fs.readFileSync(configPath, "utf-8")) as DirkitConfig;
  } catch {
    return null;
  }
}

export function writeConfig(
  config: DirkitConfig,
  cwd: string = process.cwd(),
): string {
  const configPath = getConfigPath(cwd);
  fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n", "utf-8");
  return configPath;
}
