const pool = require('../config/db');
const { withTransaction } = require('../config/transaction');
const Schedule = require('../models/Schedule');
const { AppError } = require('../utils/http');
const time = require('../utils/time');

async function createService({ name, description, price, duration_minutes }) {
    const { rows } = await pool.query(
        `INSERT INTO services (name, description, price, duration_minutes)
         VALUES ($1, $2, $3, $4) RETURNING *`,
        [name, description, price, duration_minutes]
    );
    return rows[0];
}

// مدت خدمتی که نوبت آینده دارد تغییر نمی‌کند تا تداخل ایجاد نشود
async function updateService(id, { name, description, price, duration_minutes, is_active }) {
    return withTransaction(async (db) => {
        const current = await db.query('SELECT duration_minutes FROM services WHERE id = $1 FOR UPDATE', [id]);
        if (!current.rows[0]) throw new AppError(404, 'خدمت مورد نظر پیدا نشد.');

        if (current.rows[0].duration_minutes !== duration_minutes) {
            const used = await db.query(
                `SELECT 1 FROM appointments WHERE service_id = $1 AND status <> 'cancelled'
                 AND appointment_date >= $2 LIMIT 1`,
                [id, time.salonNow().date]
            );
            if (used.rows.length) throw new AppError(409, 'این خدمت نوبت آینده دارد و مدت آن قابل تغییر نیست.');
        }

        const { rows } = await db.query(
            `UPDATE services SET name = $1, description = $2, price = $3, duration_minutes = $4, is_active = $5
             WHERE id = $6 RETURNING *`,
            [name, description, price, duration_minutes, is_active, id]
        );
        return rows[0];
    });
}

// حذف نرم: سابقه نوبت‌ها حفظ می‌شود
async function deactivateService(id) {
    const { rows } = await pool.query('UPDATE services SET is_active = FALSE WHERE id = $1 RETURNING *', [id]);
    if (!rows[0]) throw new AppError(404, 'خدمت مورد نظر پیدا نشد.');
    return rows[0];
}

async function lockSpecialist(db, id) {
    if (!(await Schedule.findSpecialist(db, id, { lock: true }))) {
        throw new AppError(404, 'متخصص مورد نظر پیدا نشد.');
    }
}

async function futureAppointments(db, specialist_id) {
    const { rows } = await db.query(
        `SELECT a.appointment_date, a.appointment_time, s.duration_minutes
         FROM appointments a JOIN services s ON s.id = a.service_id
         WHERE a.specialist_id = $1 AND a.status IN ('pending', 'confirmed') AND a.appointment_date >= $2`,
        [specialist_id, time.salonNow().date]
    );
    return rows.map((r) => {
        const start = time.toMinutes(r.appointment_time);
        return { date: r.appointment_date, start, end: start + r.duration_minutes };
    });
}

async function setServices(specialist_id, serviceIds) {
    return withTransaction(async (db) => {
        await lockSpecialist(db, specialist_id);
        const found = await db.query('SELECT id FROM services WHERE id = ANY($1::int[])', [serviceIds]);
        if (found.rows.length !== serviceIds.length) throw new AppError(404, 'یکی از خدمات پیدا نشد.');

        await db.query('DELETE FROM specialist_services WHERE specialist_id = $1', [specialist_id]);
        for (const serviceId of serviceIds) {
            await db.query('INSERT INTO specialist_services VALUES ($1, $2)', [specialist_id, serviceId]);
        }
        return serviceIds;
    });
}

async function getWorkingHours(specialist_id) {
    const { rows } = await pool.query(
        'SELECT weekday, start_time, end_time FROM working_hours WHERE specialist_id = $1 ORDER BY weekday',
        [specialist_id]
    );
    const off = await pool.query(
        'SELECT id, off_date, start_time, end_time FROM time_off WHERE specialist_id = $1 AND off_date >= $2 ORDER BY off_date, start_time',
        [specialist_id, time.salonNow().date]
    );
    return { working_hours: rows, time_off: off.rows };
}

// برنامه هفتگی به‌طور کامل جایگزین می‌شود
async function setWorkingHours(specialist_id, days) {
    return withTransaction(async (db) => {
        await lockSpecialist(db, specialist_id);

        const conflict = (await futureAppointments(db, specialist_id)).some((a) => {
            const day = days.find((d) => d.weekday === time.weekdayOf(a.date));
            return !day || a.start < time.toMinutes(day.start_time) || a.end > time.toMinutes(day.end_time);
        });
        if (conflict) throw new AppError(409, 'بعضی نوبت‌های ثبت‌شده خارج از برنامه جدید می‌افتند.');

        await db.query('DELETE FROM working_hours WHERE specialist_id = $1', [specialist_id]);
        for (const d of days) {
            await db.query(
                'INSERT INTO working_hours (specialist_id, weekday, start_time, end_time) VALUES ($1, $2, $3, $4)',
                [specialist_id, d.weekday, d.start_time, d.end_time]
            );
        }
        return days;
    });
}

async function addTimeOff(specialist_id, { date, start_time, end_time }) {
    return withTransaction(async (db) => {
        await lockSpecialist(db, specialist_id);
        const busy = (await Schedule.getBusy(db, specialist_id, date)).map((b) => {
            const start = time.toMinutes(b.start_time);
            return { start, end: b.end_time ? time.toMinutes(b.end_time) : start + b.duration_minutes };
        });
        if (!time.isFree(time.toMinutes(start_time), time.toMinutes(end_time), busy)) {
            throw new AppError(409, 'این بازه با نوبت یا زمان مسدود دیگری تداخل دارد.');
        }
        const { rows } = await db.query(
            `INSERT INTO time_off (specialist_id, off_date, start_time, end_time)
             VALUES ($1, $2, $3, $4) RETURNING *`,
            [specialist_id, date, start_time, end_time]
        );
        return rows[0];
    });
}

async function removeTimeOff(specialist_id, id) {
    const { rowCount } = await pool.query('DELETE FROM time_off WHERE id = $1 AND specialist_id = $2', [id, specialist_id]);
    if (!rowCount) throw new AppError(404, 'زمان مسدود پیدا نشد.');
}

module.exports = {
    createService, updateService, deactivateService, setServices,
    getWorkingHours, setWorkingHours, addTimeOff, removeTimeOff
};
