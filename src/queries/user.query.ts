export const CREATE_TABLE = `
  CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    age INTEGER NOT NULL,
    height NUMERIC(5,2) NOT NULL
  );
`;

export const INSERT_USER = `INSERT INTO users (name, age, height) VALUES ($1, $2, $3) RETURNING *`;

export const GET_ALL_USERS = `SELECT * FROM users ORDER BY id`;

export const GET_USER_BY_ID = `SELECT * FROM users WHERE id = $1`;

export const UPDATE_USER = `UPDATE users SET name = $1, age = $2, height = $3 WHERE id = $4 RETURNING *`;

export const DELETE_USER = `DELETE FROM users WHERE id = $1 RETURNING *`;
