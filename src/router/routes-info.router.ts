import { FastifyInstance, HTTPMethods } from "fastify";

interface RouteInfo {
  method: HTTPMethods;
  path: string;
}

export default function routesInfoRouter(routes: RouteInfo[]) {
  return async function (fastify: FastifyInstance) {
    fastify.get("/routes", async (_request, _reply) => {
      return {
        success: true,
        routes,
      };
    });
  };
}
