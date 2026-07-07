import { existsSync, mkdirSync, rmSync, cpSync } from "fs";
import { join } from "path";
import { artifactName, packageDir, run } from "./utils";

const filesToPackage = [
  "dist",
  "package.json",
  "package-lock.json",
  "ecosystem.config.js",
  ".env",
];

export function zipArtifact(): void {
  rmSync(packageDir, { recursive: true, force: true });
  rmSync(artifactName, { force: true });
  mkdirSync(packageDir, { recursive: true });

  for (const file of filesToPackage) {
    if (!existsSync(file)) {
      throw new Error(`Cannot package missing file or directory: ${file}`);
    }
    cpSync(file, join(packageDir, file), { recursive: true });
  }

  if (process.platform === "win32") {
    run(`powershell Compress-Archive -Path ${packageDir}\\* -DestinationPath ${artifactName} -Force`);
    return;
  }

  run(`cd ${packageDir} && zip -qr ../${artifactName} .`);
}

if (require.main === module) {
  zipArtifact();
}
