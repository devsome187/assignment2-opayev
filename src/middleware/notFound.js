function notFound(req, res) {
  res.status(404).json({
    error: {
      status: 404,
      message: `Route not found: ${req.method} ${req.path}`
    }
  });
}

module.exports = notFound;