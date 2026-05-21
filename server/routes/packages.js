const router  = require('express').Router();
const Package = require('../models/Package');

router.get('/', async (req, res) => {
  const pkgs = await Package.find({ is_active: true });
  res.json(pkgs);
});

module.exports = router;