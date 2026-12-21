const pool = require('../config/db');

const DETAILS = `
    SELECT a.*, s.name AS service_name, sp.full_name AS specialist_name,
           sp.specialty AS specialist_specialty
    FROM appointments a
    JOIN services s ON s.id = a.service_id
    LEFT JOIN specialists sp ON sp.id = a.specialist_id`;

async function create(db, { user_id, service_id, specialist_id, date, time }) {
    const { rows } = await db.query(
        `INSERT INTO appointments (user_id, service_id, specialist_id, appointment_date, appointment_time)
         VALUES ($1, $2, $3, $4, $5) RETURNING id`,
        [user_id, service_id, specialist_id, date, time]
    );
    return rows[0].id;
}

async function findDetailed(db, id) {
    const { rows } = await db.query(`${DETAILS} WHERE a.id = $1`, [id]);
    return rows[0] || null;
}

async function findByUser(user_id) {
    const { rows } = await pool.query(`${DETAILS} WHERE a.user_id = $1 ORDER BY a.id DESC`, [user_id]);
    return rows;
}

async function cancel(id, user_id) {
    const { rows } = await pool.query(
        `UPDATE appointments SET status = 'cancelled'
         WHERE id = $1 AND user_id = $2 AND status IN ('pending', 'confirmed')
         RETURNING *`,
        [id, user_id]
    );
    return rows[0] || null;
}

module.exports = { create, findDetailed, findByUser, cancel };
