const router   = require('express').Router();
const Category = require('../models/Category');

router.get('/', async (req, res) => {
  const cats = await Category.find({ is_active: true });
  res.json(cats);
});

module.exports = router;