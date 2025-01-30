const performanceMonitor = (req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.url} - ${duration}ms`);

    if (duration > 1000) {
      console.warn(`慢请求警告: ${req.method} ${req.url} - ${duration}ms`);
    }
  });

  next();
};

module.exports = performanceMonitor;