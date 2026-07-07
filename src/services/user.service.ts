import { query } from '../db-config/pg.config';
import * as queries from '../queries/user.query';
import { User, CreateUserInput, UpdateUserInput } from '../types/user.types';

export const createUser = async (userData: CreateUserInput): Promise<User> => {
  const { name, age, height } = userData;
  const result = await query(queries.INSERT_USER, [name, age, height]);
  return result.rows[0];
};

export const getAllUsers = async (): Promise<User[]> => {
  const result = await query(queries.GET_ALL_USERS);
  return result.rows;
};

export const getUserById = async (id: number): Promise<User | undefined> => {
  const result = await query(queries.GET_USER_BY_ID, [id]);
  return result.rows[0];
};

export const updateUser = async (id: number, userData: UpdateUserInput): Promise<User | undefined> => {
  const { name, age, height } = userData;
  const result = await query(queries.UPDATE_USER, [name, age, height, id]);
  return result.rows[0];
};

export const deleteUser = async (id: number): Promise<User | undefined> => {
  const result = await query(queries.DELETE_USER, [id]);
  return result.rows[0];
};

export const createTable = async (): Promise<void> => {
  await query(queries.CREATE_TABLE);
};
