/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: "fastify-app",
      home: "aws",
    };
  },

  async run() {
    console.log("This project uses npm run deploy for the existing EC2/S3/SSM deployment flow.");
  },
});
