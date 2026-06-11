const validate = (schema, source = "body") => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[source], {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      error.statusCode = 400;
      error.isJoi = true;
      return next(error);
    }

    req.validatedData = value;
    next();
  };
};

module.exports = validate;
