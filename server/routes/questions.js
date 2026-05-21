const router = require('express').Router();

const questions = [
  { q: 'What does MERN stand for?', a: 'MongoDB, Express, React, Node.js' },
  { q: 'What is JWT used for?', a: 'Stateless authentication via signed tokens' },
  { q: 'What is RBAC?', a: 'Role-Based Access Control — permissions by role' },
];

router.get('/random', (req, res) => {
  const q = questions[Math.floor(Math.random() * questions.length)];
  res.json(q);
});

module.exports = router;