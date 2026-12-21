const { parseId } = require('../utils/http');
const v = require('./common');

// اعتبارسنجی اطلاعات ثبت نوبت
function validateAppointment(req, res, next) {
    const b = req.body || {};
    req.booking = {
        service_id: parseId(b.service_id),
        specialist_id: parseId(b.specialist_id),
        date: v.date(b.appointment_date),
        time: v.clock(b.appointment_time)
    };
    next();
}

module.exports = { validateAppointment };
