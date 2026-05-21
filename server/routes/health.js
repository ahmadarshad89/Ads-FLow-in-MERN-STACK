const router = require('express').Router();

router.get('/db', (req, res) => {
  const state = require('mongoose').connection.readyState;
  res.json({ status: state === 1 ? 'connected' : 'disconnected', checked_at: new Date() });
});

module.exports = router;