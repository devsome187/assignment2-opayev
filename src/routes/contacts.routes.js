const { Router } = require('express');
const validate = require('../middleware/validate');
const controller = require('../controllers/contacts.controller');

const router = Router();

router
  .route('/')
  .get(controller.getAll)
  .post(validate(false), controller.create)
  .all((req, res) => {
    res.set('Allow', 'GET, POST');
    res.status(405).json({
      error: {
        status: 405,
        message: `Method ${req.method} not allowed`,
        requestId: req.id
      }
    });
  });

router
  .route('/:id')
  .get(controller.getById)
  .put(validate(false), controller.update)
  .patch(validate(true), controller.partialUpdate)
  .delete(controller.remove)
  .all((req, res) => {
    res.set('Allow', 'GET, PUT, PATCH, DELETE');
    res.status(405).json({
      error: {
        status: 405,
        message: `Method ${req.method} not allowed`,
        requestId: req.id
      }
    });
  });

module.exports = router;