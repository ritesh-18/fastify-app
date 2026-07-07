import { FastifyRequest, FastifyReply } from 'fastify';
import * as userService from '../services/user.service';
import { CreateUserInput, UpdateUserInput, User } from '../types/user.types';

interface IdParams {
  id: string;
}

export const createUser = async (
  request: FastifyRequest<{ Body: CreateUserInput }>,
  reply: FastifyReply
) => {
  try {
    const { name, age, height } = request.body;

    if (!name || age === undefined || height === undefined) {
      return reply.status(400).send({ error: 'Name, age, and height are required' });
    }

    const user: User = await userService.createUser({ name, age, height });
    return reply.status(201).send(user);
  } catch (err) {
    request.log.error(err);
    return reply.status(500).send({ error: 'Internal server error' });
  }
};

export const getAllUsers = async (
  _request: FastifyRequest,
  reply: FastifyReply
) => {
  try {
    const users: User[] = await userService.getAllUsers();
    return reply.status(200).send(users);
  } catch (err) {
    _request.log.error(err);
    return reply.status(500).send({ error: 'Internal server error' });
  }
};

export const getUserById = async (
  request: FastifyRequest<{ Params: IdParams }>,
  reply: FastifyReply
) => {
  try {
    const { id } = request.params;
    const parsedId = parseInt(id, 10);

    if (isNaN(parsedId)) {
      return reply.status(400).send({ error: 'Invalid user ID' });
    }

    const user: User | undefined = await userService.getUserById(parsedId);

    if (!user) {
      return reply.status(404).send({ error: 'User not found' });
    }

    return reply.status(200).send(user);
  } catch (err) {
    request.log.error(err);
    return reply.status(500).send({ error: 'Internal server error' });
  }
};

export const updateUser = async (
  request: FastifyRequest<{ Params: IdParams; Body: UpdateUserInput }>,
  reply: FastifyReply
) => {
  try {
    const { id } = request.params;
    const parsedId = parseInt(id, 10);

    if (isNaN(parsedId)) {
      return reply.status(400).send({ error: 'Invalid user ID' });
    }

    const { name, age, height } = request.body;

    if (!name || age === undefined || height === undefined) {
      return reply.status(400).send({ error: 'Name, age, and height are required' });
    }

    const user: User | undefined = await userService.updateUser(parsedId, { name, age, height });

    if (!user) {
      return reply.status(404).send({ error: 'User not found' });
    }

    return reply.status(200).send(user);
  } catch (err) {
    request.log.error(err);
    return reply.status(500).send({ error: 'Internal server error' });
  }
};

export const deleteUser = async (
  request: FastifyRequest<{ Params: IdParams }>,
  reply: FastifyReply
) => {
  try {
    const { id } = request.params;
    const parsedId = parseInt(id, 10);

    if (isNaN(parsedId)) {
      return reply.status(400).send({ error: 'Invalid user ID' });
    }

    const user: User | undefined = await userService.deleteUser(parsedId);

    if (!user) {
      return reply.status(404).send({ error: 'User not found' });
    }

    return reply.status(200).send({ message: 'User deleted successfully', user });
  } catch (err) {
    request.log.error(err);
    return reply.status(500).send({ error: 'Internal server error' });
  }
};
