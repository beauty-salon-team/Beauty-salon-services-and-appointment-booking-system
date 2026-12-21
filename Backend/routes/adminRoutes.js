const router = require('express').Router();
const { authenticateToken, requireAdmin } = require('../middleware/authMiddleware');
const v = require('../validators/adminValidator');
const admin = require('../services/adminService');
const { handle, parseId } = require('../utils/http');

router.use(authenticateToken, requireAdmin);

const send = (status, fn) => handle(async (req, res) => {
    res.status(status).json({ success: true, data: await fn(req) });
});
const id = (req) => parseId(req.params.id);

// خدمات (US-08)
router.post('/services', v.validateService, send(201, (req) => admin.createService(req.body)));
router.put('/services/:id', v.validateService, send(200, (req) => admin.updateService(id(req), req.body)));
router.delete('/services/:id', send(200, (req) => admin.deactivateService(id(req))));

// برنامه کاری متخصصان (US-09)
router.put('/specialists/:id/services', v.validateServiceIds,
    send(200, (req) => admin.setServices(id(req), req.body.service_ids)));
router.get('/specialists/:id/schedule', send(200, (req) => admin.getWorkingHours(id(req))));
router.put('/specialists/:id/working-hours', v.validateWorkingHours,
    send(200, (req) => admin.setWorkingHours(id(req), req.body.days)));
router.post('/specialists/:id/time-off', v.validateTimeOff,
    send(201, (req) => admin.addTimeOff(id(req), req.body)));
router.delete('/specialists/:id/time-off/:offId',
    send(200, (req) => admin.removeTimeOff(id(req), parseId(req.params.offId))));

module.exports = router;
