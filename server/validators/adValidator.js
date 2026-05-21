const { body, validationResult } = require('express-validator');

const adRules = [
  body('title').trim().notEmpty().withMessage('Title is required')
               .isLength({ max: 100 }).withMessage('Max 100 chars'),
  body('description').trim().notEmpty().withMessage('Description is required')
                     .isLength({ min: 20 }).withMessage('Min 20 chars'),
  body('category_id').notEmpty().withMessage('Category is required'),
  body('price').optional().isNumeric().withMessage('Price must be a number'),
];

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  next();
};

module.exports = { adRules, validate };