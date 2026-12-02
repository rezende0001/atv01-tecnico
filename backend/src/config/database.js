import pg from 'pg';
import 'dotenv/config';

// Devolve NUMERIC como número, e DATE / TIMESTAMP como texto (sem conversão de fuso)
pg.types.setTypeParser(1700, (v) => (v === null ? null : parseFloat(v)));
pg.types.setTypeParser(1082, (v) => v);
pg.types.setTypeParser(1114, (v) => v.replace(' ', 'T').slice(0, 16));

export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: false } : false,
});

export const query = (text, params) => pool.query(text, params);
