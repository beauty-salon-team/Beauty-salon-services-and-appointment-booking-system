const pool = require('../config/db');

async function createUser(full_name, email, password_hash, phone) {
    const { rows } = await pool.query(
        `INSERT INTO users (full_name, email, password_hash, phone)
         VALUES ($1, $2, $3, $4) RETURNING id, full_name, email, phone, role`,
        [full_name, email, password_hash, phone]
    );
    return rows[0];
}

// ورود با ایمیل یا شماره تماس
async function findByIdentifier(identifier) {
    const { rows } = await pool.query('SELECT * FROM users WHERE email = $1 OR phone = $1', [identifier]);
    return rows[0] || null;
}

module.exports = { createUser, findByIdentifier };
