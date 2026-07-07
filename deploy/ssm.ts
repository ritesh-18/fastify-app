import { execSync } from "child_process";
import { mkdirSync, writeFileSync } from "fs";
import { resolve } from "path";
import { artifactName, remoteDir, requireEnv, run } from "./utils";

function generatePresignedUrl(bucket: string, key: string): string {
  const expiration = process.env.DEPLOY_PRESIGN_EXPIRY ?? "3600";
  const url = execSync(
    `aws s3 presign s3://${bucket}/${key} --expires-in ${expiration}`,
    { encoding: "utf-8" }
  ).toString().trim();
  console.log(`Generated presigned URL (expires in ${expiration}s)`);
  return url;
}

export function triggerSsmDeployment(): void {
  const bucket = requireEnv("DEPLOY_BUCKET");
  const instanceId = requireEnv("DEPLOY_INSTANCE_ID");
  const key = process.env.DEPLOY_KEY ?? artifactName;

  const presignedUrl = generatePresignedUrl(bucket, key);

  const commands = [
    `mkdir -p ${remoteDir}`,
    `cd ${remoteDir}`,
    `curl -f -o ${artifactName} "${presignedUrl}"`,
    `unzip -oq ${artifactName}`,
    "npm ci --omit=dev",
    "npm i -g pm2",
    "pm2 reload ecosystem.config.js --update-env || pm2 start ecosystem.config.js",
  ];

  mkdirSync("deploy/.tmp", { recursive: true });
  const parametersPath = resolve("deploy/.tmp/ssm-parameters.json");
  writeFileSync(parametersPath, JSON.stringify({ commands }, null, 2));

  run([
    "aws ssm send-command",
    "--document-name AWS-RunShellScript",
    `--instance-ids ${instanceId}`,
    `--parameters file://${parametersPath}`,
  ].join(" "));
}

if (require.main === module) {
  triggerSsmDeployment();
}
