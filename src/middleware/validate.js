const { validate } = require('../models/contacts.model');

function validateContact(isPatch = false) {
  return (req, res, next) => {
    const { errors, value } = validate(req.body, isPatch);

    if (errors.length > 0) {
      return res.status(400).json({
        error: {
          status: 400,
          message: 'Validation failed',
          details: errors,
          requestId: req.id
        }
      });
    }

    req.body = value;
    next();
  };
}

module.exports = validateContact;