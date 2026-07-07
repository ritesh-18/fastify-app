import { Pool, QueryResult } from 'pg';

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'fastify_demo',
  port: Number(process.env.DB_PORT) || 5432,
  max: Number(process.env.DB_MAX_COUNT) || 20,
  idleTimeoutMillis: Number(process.env.DB_IDLE_TIMEOUT) || 30000,
  connectionTimeoutMillis: Number(process.env.DB_CONNECTION_TIMEOUT) || 2000,
});

pool.on('connect', () => {
  console.log('DB connected successfully');
});

const query = (text: string, params?: unknown[]): Promise<QueryResult> => {
  return pool.query(text, params);
};

export { query };
