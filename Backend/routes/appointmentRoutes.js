const router = require('express').Router();
const { authenticateToken } = require('../middleware/authMiddleware');
const { validateAppointment } = require('../validators/appointmentValidator');
const c = require('../controllers/appointmentController');
const { handle } = require('../utils/http');

router.use(authenticateToken);
router.post('/', validateAppointment, handle(c.createAppointment));
router.get('/', handle(c.getUserAppointments));
router.patch('/:id/cancel', handle(c.cancelAppointment));

module.exports = router;
