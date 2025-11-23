import { ApiError } from '../core/apiError.js';

export const errorMiddleware = (err, req, res, next) => {
  const status = err instanceof ApiError ? err.statusCode : 500;

  res.status(status).json({
    success: false,
    message: err.message || 'Something went wrong',
  });
};
