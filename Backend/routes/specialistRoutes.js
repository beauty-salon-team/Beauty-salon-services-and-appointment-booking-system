const router = require('express').Router();
const { getAllSpecialistsController } = require('../controllers/specialistController');
const { getFreeSlots } = require('../services/appointmentService');
const { handle, parseId } = require('../utils/http');
const { date } = require('../validators/common');

router.get('/', getAllSpecialistsController);

// زمان‌های خالی متخصص (US-04)
router.get('/:id/slots', handle(async (req, res) => {
    const slots = await getFreeSlots({
        specialist_id: parseId(req.params.id),
        service_id: parseId(req.query.service_id),
        date: date(req.query.date)
    });
    res.json({ success: true, count: slots.length, data: slots });
}));

module.exports = router;
