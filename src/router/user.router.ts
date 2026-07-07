import { FastifyInstance } from 'fastify';
import * as userController from '../controllers/user.controller';
import { createTable } from '../services/user.service';

const userRoutes = async (fastify: FastifyInstance) => {
  fastify.addHook('onReady', async () => {
    await createTable();
  });

  fastify.post('/users', userController.createUser);
  fastify.get('/users', userController.getAllUsers);
  fastify.get('/users/:id', userController.getUserById);
  fastify.put('/users/:id', userController.updateUser);
  fastify.delete('/users/:id', userController.deleteUser);
};

export default userRoutes;
