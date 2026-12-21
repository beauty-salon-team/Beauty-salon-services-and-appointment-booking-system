require('dotenv').config();

const { Pool, types } = require('pg');

// ستون DATE به همان شکل YYYY-MM-DD برگردد (جلوگیری از جابه‌جایی روز)
types.setTypeParser(1082, (value) => value);

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT),
});

module.exports = pool;
