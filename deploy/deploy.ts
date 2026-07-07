import "dotenv/config";
import { build } from "./build";
import { triggerSsmDeployment } from "./ssm";
import { upload } from "./upload";
import { zipArtifact } from "./zip";

build();
zipArtifact();
upload();
triggerSsmDeployment();
