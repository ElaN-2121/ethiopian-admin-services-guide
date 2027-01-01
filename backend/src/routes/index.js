import { Router } from 'express';
import { getDbStatus } from '../config/db.js';
import authRoutes from '../modules/auth/routes.js';
import plansRoutes from '../modules/plans/routes.js';
import meRoutes from '../modules/me/routes.js';
import catalogRoutes from '../modules/catalog/routes.js';
import officesRoutes from '../modules/offices/routes.js';
import communityRoutes from '../modules/community/routes.js';
import premiumRoutes from '../modules/premium/routes.js';
import handlerRequestsRoutes from '../modules/handlerRequests/routes.js';
import handlersRoutes from '../modules/handlers/routes.js';
import adminRoutes from '../modules/admin/routes.js';

export const apiRouter = Router();

apiRouter.get('/health', (_req, res) => {
  res.json({
    data: {
      status: 'ok',
      service: 'waypoint-et-api',
      db: getDbStatus(),
      timestamp: new Date().toISOString(),
    },
  });
});

// Register one router per module. Keep more specific prefixes before broader ones.
apiRouter.use('/auth', authRoutes);
apiRouter.use('/plans', plansRoutes);
apiRouter.use('/me', meRoutes);
apiRouter.use('/services', catalogRoutes);
apiRouter.use('/offices', officesRoutes);
apiRouter.use('/premium/handler-requests', handlerRequestsRoutes);
apiRouter.use('/premium', premiumRoutes);
apiRouter.use('/admin', adminRoutes);
// Community spans /services/:slug/ratings, /ratings, /service-requests, and /feedback.
apiRouter.use('/', communityRoutes);
// Handlers spans /handler-applications and /handler/assignments.
apiRouter.use('/', handlersRoutes);
