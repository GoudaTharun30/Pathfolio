const env = require('../config/environment');

const errorHandler = (err, req, res, next) => {
  console.error('[Pathfolio API Error]:', err);

  const statusCode = res.statusCode && res.statusCode !== 200
    ? res.statusCode
    : (err.statusCode || 500);

  const isProd = env.NODE_ENV === 'production';
  const message = (isProd && statusCode >= 500)
    ? 'An unexpected server error occurred.'
    : (err.message || 'An unexpected server error occurred.');

  res.status(statusCode).json({
    error: message,
    status: statusCode
  });
};

module.exports = errorHandler;
