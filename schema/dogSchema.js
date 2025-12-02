const Joi = require("joi");

const dogSchema = Joi.object({
  name: Joi.string().required(),
  age: Joi.number().integer().min(0).required(),
  breed: Joi.string().required(),
});

module.exports = dogSchema;
