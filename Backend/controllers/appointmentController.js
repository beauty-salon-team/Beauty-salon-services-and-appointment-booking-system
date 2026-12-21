const Appointment = require('../models/Appointment');
const appointments = require('../services/appointmentService');
const { AppError, parseId } = require('../utils/http');

async function createAppointment(req, res) {
    const appointment = await appointments.bookAppointment({ ...req.booking, user_id: req.user.id });
    res.status(201).json({ success: true, message: 'نوبت با موفقیت ثبت شد.', appointment });
}

async function getUserAppointments(req, res) {
    const list = await Appointment.findByUser(req.user.id);
    res.json({
        success: true,
        count: list.length,
        message: list.length ? undefined : 'هنوز نوبتی ثبت نکرده‌اید.',
        appointments: list
    });
}

async function cancelAppointment(req, res) {
    const appointment = await Appointment.cancel(parseId(req.params.id), req.user.id);
    if (!appointment) throw new AppError(404, 'نوبت پیدا نشد یا متعلق به شما نیست یا قابل لغو نیست.');
    res.json({ success: true, message: 'نوبت با موفقیت لغو شد.', appointment });
}

module.exports = { createAppointment, getUserAppointments, cancelAppointment };
