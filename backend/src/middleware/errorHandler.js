function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  if (error.code === 'P2002') {
    return res.status(409).json({ success: false, message: 'A record with that unique value already exists.' });
  }
  if (error.code === 'P2025') {
    return res.status(404).json({ success: false, message: 'Record not found.' });
  }

  console.error(error);
  return res.status(error.status || 500).json({
    success: false,
    message: process.env.NODE_ENV === 'production' ? 'Internal server error.' : error.message,
  });
}

module.exports = errorHandler;
