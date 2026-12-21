export function notFoundHandler(_request, response) {
  response.status(404).json({
    success: false,
    error: { message: 'Route not found.', details: [] },
  });
}

export function errorHandler(error, _request, response, _next) {
  if (response.headersSent) return;

  if (error?.type === 'entity.parse.failed') {
    response.status(400).json({
      success: false,
      error: { message: 'Request body must contain valid JSON.', details: [] },
    });
    return;
  }

  if (error?.name === 'ValidationError') {
    response.status(400).json({
      success: false,
      error: {
        message: 'Application validation failed.',
        details: Object.values(error.errors ?? {}).map(({ path, message }) => ({
          field: path,
          message,
        })),
      },
    });
    return;
  }

  if (error?.name === 'CastError') {
    response.status(400).json({
      success: false,
      error: { message: 'Invalid application identifier.', details: [] },
    });
    return;
  }

  if (
    error?.name === 'MongooseServerSelectionError' ||
    error?.name === 'MongoNetworkError' ||
    error?.name === 'MongoServerError' ||
    error?.name === 'MongooseError'
  ) {
    response.status(503).json({
      success: false,
      error: { message: 'Database is currently unavailable.', details: [] },
    });
    return;
  }

  response.status(500).json({
    success: false,
    error: { message: 'An unexpected server error occurred.', details: [] },
  });
}
