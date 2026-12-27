function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed' || err instanceof SyntaxError) {
    return res.status(400).json({
      error: {
        status: 400,
        message: 'Invalid JSON in request body',
        requestId: req.id
      }
    });
  }

  console.error(`[${req.id}] ${err.stack || err.message}`);

  res.status(500).json({
    error: {
      status: 500,
      message: 'Internal server error',
      requestId: req.id
    }
  });
}

module.exports = errorHandler;