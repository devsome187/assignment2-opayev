function logger(req, res, next) {
  const start = process.hrtime.bigint();

  res.on('finish', () => {
    const elapsedMs = Number(process.hrtime.bigint() - start) / 1e6;
    const timestamp = new Date().toISOString();
    const shortId = String(req.id).slice(0, 8);
    console.log(
      `[${timestamp}] ${shortId} ${req.method} ${req.originalUrl} ${res.statusCode} - ${elapsedMs.toFixed(1)}ms`
    );
  });

  next();
}

module.exports = logger;