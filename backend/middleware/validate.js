const { AppError } = require('./errorHandler');

// Wraps a Zod schema and validates req.body (or req.query)
const validate = (schema, source = 'body') => (req, res, next) => {
  const result = schema.safeParse(req[source]);
  if (!result.success) {
    const messages = result.error.errors.map((e) => `${e.path.join('.')}: ${e.message}`);
    return next(new AppError(`Validation failed: ${messages.join(', ')}`, 400));
  }
  req[source] = result.data;
  next();
};

module.exports = validate;
