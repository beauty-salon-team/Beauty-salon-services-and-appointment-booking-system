const pool = require('../config/db');
const { withTransaction } = require('../config/transaction');
const Appointment = require('../models/Appointment');
const Schedule = require('../models/Schedule');
const { AppError } = require('../utils/http');
const time = require('../utils/time');

async function loadDay(db, { specialist_id, service_id, date }, options) {
    if (!(await Schedule.findSpecialist(db, specialist_id, options))) {
        throw new AppError(404, 'متخصص مورد نظر پیدا نشد.');
    }
    const service = await Schedule.findOfferedService(db, specialist_id, service_id);
    if (!service) throw new AppError(400, 'این متخصص خدمت انتخاب‌شده را ارائه نمی‌دهد.');

    const hours = await Schedule.getWorkingHours(db, specialist_id, time.weekdayOf(date));
    const busy = (await Schedule.getBusy(db, specialist_id, date)).map((b) => {
        const start = time.toMinutes(b.start_time);
        return { start, end: b.end_time ? time.toMinutes(b.end_time) : start + b.duration_minutes };
    });

    return {
        duration: service.duration_minutes,
        open: hours ? time.toMinutes(hours.start_time) : 0,
        close: hours ? time.toMinutes(hours.end_time) : 0,
        busy
    };
}

async function getFreeSlots(query) {
    const day = await loadDay(pool, query);
    return time.freeSlots({ ...day, date: query.date });
}

async function bookAppointment(request) {
    return withTransaction(async (db) => {
        const day = await loadDay(db, request, { lock: true });
        const start = time.toMinutes(request.time);
        const end = start + day.duration;

        if (time.isPast(request.date, start)) {
            throw new AppError(400, 'امکان رزرو نوبت در زمان گذشته وجود ندارد.');
        }
        if (start < day.open || end > day.close) {
            throw new AppError(400, 'این زمان خارج از ساعات کاری متخصص است.');
        }
        if (!time.isFree(start, end, day.busy)) {
            throw new AppError(409, 'متخصص در این بازه زمانی در دسترس نیست.');
        }

        const id = await Appointment.create(db, request);
        return Appointment.findDetailed(db, id);
    });
}

module.exports = { getFreeSlots, bookAppointment };
