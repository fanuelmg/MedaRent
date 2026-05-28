import { Pool } from 'pg';
import { env } from './env';

const pool = new Pool({
  connectionString: env.db.url,
  host: env.db.url ? undefined : env.db.host,
  port: env.db.url ? undefined : env.db.port,
  database: env.db.url ? undefined : env.db.name,
  user: env.db.url ? undefined : env.db.user,
  password: env.db.url ? undefined : env.db.password,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

pool.on('error', (err) => {
  console.error('Unexpected database pool error:', err);
});

export const db = {
  query: (text: string, params?: unknown[]) => pool.query(text, params),
  getClient: () => pool.connect(),
  pool,
};
