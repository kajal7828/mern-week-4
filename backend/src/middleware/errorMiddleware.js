export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` })
}

export function errorHandler(error, req, res, next) {
  console.error(error)
  const status = error.statusCode || error.status || 500
  res.status(status).json({
    message: error.message || 'Server error',
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack }),
  })
}
