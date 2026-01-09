// db.js
import pkg from 'pg';
const { Pool } = pkg;

export const pool = new Pool({
  user: 'postgres',
  password: '12345',
  host: 'localhost',
  database: 'testing_ai',
  port: 5432
});
