echo const { Pool } = require('pg');> src\db.js
echo const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });>> src\db.js
echo module.exports = { query: (text, params) => pool.query(text, params) };>> src\db.js
