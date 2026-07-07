import { run } from "./utils";

export function build(): void {
  run("npm run build");
}

if (require.main === module) {
  build();
}
