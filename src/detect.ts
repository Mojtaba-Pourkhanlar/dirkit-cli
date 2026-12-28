import fs from "node:fs";
import path from "node:path";

export interface ProjectInfo {
  framework: "nextjs" | "vite" | "unknown";
  hasSrcDir: boolean;
  isTypeScript: boolean;
  rootDir: string;
}

export function detectProject(cwd: string = process.cwd()): ProjectInfo {
  const pkgPath = path.join(cwd, "package.json");
  let framework: ProjectInfo["framework"] = "unknown";
  let isTypeScript = false;

  if (fs.existsSync(pkgPath)) {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
    const allDeps = {
      ...pkg.dependencies,
      ...pkg.devDependencies,
    };

    if (allDeps["next"]) {
      framework = "nextjs";
    } else if (allDeps["vite"]) {
      framework = "vite";
    }

    if (
      allDeps["typescript"] ||
      fs.existsSync(path.join(cwd, "tsconfig.json"))
    ) {
      isTypeScript = true;
    }
  }

  const hasSrcDir = fs.existsSync(path.join(cwd, "src"));

  return {
    framework,
    hasSrcDir,
    isTypeScript,
    rootDir: cwd,
  };
}
