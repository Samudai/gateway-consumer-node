import express, { Express, Router } from 'express';
import { PaymentController } from '../../controllers/paymentController/payment';
import { ProviderController } from '../../controllers/paymentController/provider';
import { requireAuth } from '../../middlewares/requireAuth';
import { adminRoleAuth, memberRoleAuth } from '../../middlewares/roleAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';

export class PaymentRouter {
  app: Express;
  private router: Router;
  private paymentController: PaymentController;
  private providerController: ProviderController;

  constructor(app: Express) {
    this.app = app;
    this.router = express.Router();
    this.paymentController = new PaymentController();
    this.providerController = new ProviderController();
  }

  paymentRouter = () => {
    //Payment
    this.router.post('/payment/add', adminRoleAuth, requireAuth, verifyAuth, this.paymentController.addPayment);
    this.router.get(
      '/payment/get/dao/:daoId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.paymentController.getPlatformPaymentsForDAO
    );
    this.router.get(
      '/payment/get/member/:memberId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.paymentController.getPlatformPaymentsForMemember
    );
    this.router.get(
      '/payment/get/task/:taskId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.paymentController.getPaymentForTask
    );
    this.router.get(
      '/payment/get/payment/:paymentId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.paymentController.getPayment
    );
    this.router.post('/payment/update/status', requireAuth, verifyAuth, this.paymentController.updateStatus);

    //Provider
    this.router.post('/provider/create', adminRoleAuth, requireAuth, verifyAuth, this.providerController.create);
    this.router.get(
      '/provider/get/dao/:daoId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.providerController.getProviderForDao
    );
    this.router.post(
      '/provider/update',
      adminRoleAuth,
      requireAuth,
      verifyAuth,
      this.providerController.updateProvider
    );
    this.router.delete(
      '/provider/delete/:providerId',
      adminRoleAuth,
      requireAuth,
      verifyAuth,
      this.providerController.deleteProvider
    );

    this.app.use('/api', this.router);
  };
}
