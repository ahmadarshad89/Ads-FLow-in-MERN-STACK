const router = require('express').Router();
const { getPublicAds, getAdBySlug } = require('../controllers/adController');

router.get('/',      getPublicAds);
router.get('/:slug', getAdBySlug);

module.exports = router;