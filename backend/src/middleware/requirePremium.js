import { AppError } from './errorHandler.js';

export function requirePremium(req, _res, next) {
  if (!req.user) {
    return next(new AppError(401, 'UNAUTHORIZED', 'Authentication is required'));
  }
  if (req.user.plan !== 'premium') {
    return next(
      new AppError(403, 'PREMIUM_REQUIRED', 'A Premium plan is required for this resource'),
    );
  }
  return next();
}
