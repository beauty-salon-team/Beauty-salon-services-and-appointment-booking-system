const pool = require('../config/db');

// دریافت فهرست متخصص‌های سالن
async function getAllSpecialists() {
    const result = await pool.query(
        `SELECT sp.id, sp.full_name, sp.specialty,
                COALESCE(array_agg(ss.service_id) FILTER (WHERE ss.service_id IS NOT NULL), '{}') AS service_ids
         FROM specialists sp
         LEFT JOIN specialist_services ss ON ss.specialist_id = sp.id
         WHERE sp.is_active
         GROUP BY sp.id ORDER BY sp.id`
    );

    return result.rows;
}

module.exports = {
    getAllSpecialists
};