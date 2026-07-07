import { artifactName, requireEnv, run } from "./utils";

export function upload(): void {
  const bucket = requireEnv("DEPLOY_BUCKET");
  const key = process.env.DEPLOY_KEY ?? artifactName;

  run(`aws s3 cp ${artifactName} s3://${bucket}/${key}`);
}

if (require.main === module) {
  upload();
}
