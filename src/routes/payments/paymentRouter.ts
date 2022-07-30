import express, { Express, Router } from 'express';
import { PaymentController } from '../../controllers/paymentController/payment';
import { requireAuth } from '../../middlewares/requireAuth';
import { adminRoleAuth, memberRoleAuth } from '../../middlewares/roleAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';

export class PaymentRouter {
  app: Express;
  private router: Router;
  private paymentController: PaymentController;

  constructor(app: Express) {
    this.app = app;
    this.router = express.Router();
    this.paymentController = new PaymentController();
  }

  paymentRouter = () => {
    this.router.post('/add', adminRoleAuth, requireAuth, verifyAuth, this.paymentController.addPayment);
    this.router.get(
      '/get/dao/:daoId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.paymentController.getPlatformPaymentsForDAO
    );
    this.router.get(
      '/get/member/:memberId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.paymentController.getPlatformPaymentsForMemember
    );
    this.router.get(
      '/get/task/:taskId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.paymentController.getPaymentForTask
    );
    this.router.get(
      '/get/payment/:paymentId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.paymentController.getPayment
    );
    this.router.post('/update/status', requireAuth, verifyAuth, this.paymentController.updateStatus);

    this.app.use('/api/payment', this.router);
  };
}
