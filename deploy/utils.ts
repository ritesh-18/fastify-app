import { execSync } from "child_process";

export const artifactName = process.env.DEPLOY_ARTIFACT ?? "backend.zip";
export const packageDir = process.env.DEPLOY_PACKAGE_DIR ?? "deploy-package";
export const remoteDir = process.env.DEPLOY_REMOTE_DIR ?? "/var/www/backend";

export function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export function run(command: string): void {
  console.log(`\n> ${command}`);
  execSync(command, {
    stdio: "inherit",
  });
}
