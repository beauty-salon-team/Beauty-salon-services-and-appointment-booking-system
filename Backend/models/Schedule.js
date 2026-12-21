// همه توابع db می‌گیرند تا داخل transaction هم قابل استفاده باشند

// قفل ردیف متخصص: رزرو و تغییر برنامه برای یک متخصص پشت سر هم انجام می‌شوند
async function findSpecialist(db, id, { lock = false } = {}) {
    const { rows } = await db.query(
        `SELECT id FROM specialists WHERE id = $1 AND is_active${lock ? ' FOR UPDATE' : ''}`,
        [id]
    );
    return rows[0] || null;
}

async function findOfferedService(db, specialist_id, service_id) {
    const { rows } = await db.query(
        `SELECT s.id, s.duration_minutes FROM services s
         JOIN specialist_services ss ON ss.service_id = s.id
         WHERE ss.specialist_id = $1 AND s.id = $2 AND s.is_active`,
        [specialist_id, service_id]
    );
    return rows[0] || null;
}

async function getWorkingHours(db, specialist_id, weekday) {
    const { rows } = await db.query(
        'SELECT start_time, end_time FROM working_hours WHERE specialist_id = $1 AND weekday = $2',
        [specialist_id, weekday]
    );
    return rows[0] || null;
}

// نوبت‌های فعال و زمان‌های مسدود متخصص در یک روز
async function getBusy(db, specialist_id, date) {
    const { rows } = await db.query(
        `SELECT a.appointment_time AS start_time, s.duration_minutes, NULL::time AS end_time
         FROM appointments a JOIN services s ON s.id = a.service_id
         WHERE a.specialist_id = $1 AND a.appointment_date = $2 AND a.status <> 'cancelled'
         UNION ALL
         SELECT start_time, NULL, end_time FROM time_off
         WHERE specialist_id = $1 AND off_date = $2`,
        [specialist_id, date]
    );
    return rows;
}

module.exports = { findSpecialist, findOfferedService, getWorkingHours, getBusy };
