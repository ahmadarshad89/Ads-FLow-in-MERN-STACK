const router = require('express').Router();
const { protect, authorize } = require('../middleware/auth');
const { getPaymentQueue, verifyPayment, getAnalytics, getUsers } = require('../controllers/adminController');

router.use(protect, authorize('admin', 'superadmin'));

router.get('/payment-queue',          getPaymentQueue);
router.patch('/payments/:id/verify',  verifyPayment);
router.get('/analytics/summary',      getAnalytics);
router.get('/users',                  getUsers);

module.exports = router;