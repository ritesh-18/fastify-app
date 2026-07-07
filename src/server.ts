import 'dotenv/config';
import Fastify from 'fastify';
import routesInfoRouter from './router/routes-info.router';
import userRoutes from './router/user.router';

const fastify = Fastify({ logger: true });

const allRoutes: { method: string; path: string }[] = [];
fastify.addHook("onRoute", (routeOptions) => {
  const methods = Array.isArray(routeOptions.method)
    ? routeOptions.method
    : [routeOptions.method];
  for (const method of methods) {
    allRoutes.push({ method, path: routeOptions.path });
  }
});

fastify.register(routesInfoRouter(allRoutes));
fastify.register(userRoutes);

fastify.get('/', (_request, reply) => {
  reply.status(200).send({
    msg: 'Server is up and running',
    success: true,
    version: '1.0',
  });
});

const start = async () => {
  try {
    await fastify.listen({
      port: Number(process.env.PORT) || 7777,
      host: '0.0.0.0',
    });
    console.log('Server Running...');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
