export default function validateId(request, response, next) {
  if (!/^[a-f\d]{24}$/i.test(request.params.id)) {
    return response.status(400).json({
      success: false,
      error: { message: 'Invalid application identifier.', details: [] },
    });
  }
  return next();
}
