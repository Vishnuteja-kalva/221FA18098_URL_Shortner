const Joi = require('joi');

const schema = Joi.object({
  originalUrl: Joi.string().uri().required(),
  shortCode: Joi.string().alphanum().min(3).max(20).optional().allow('')
});

module.exports = (req, res, next) => {
  const { error } = schema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  next();
};
