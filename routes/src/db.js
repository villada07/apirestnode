import pg from 'pg';

export const pool = new pg.Pool({
    user: 'postgres',
    host: 'localhost',
    password: '4709awoo',
    database: 'cdautoalert_db',
    port: 5432,
});