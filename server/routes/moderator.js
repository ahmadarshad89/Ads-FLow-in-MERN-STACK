const router = require('express').Router();
const { protect, authorize } = require('../middleware/auth');
const { getReviewQueue, reviewAd } = require('../controllers/moderatorController');

router.use(protect, authorize('moderator', 'admin', 'superadmin'));

router.get('/review-queue',        getReviewQueue);
router.patch('/ads/:id/review',    reviewAd);

module.exports = router;