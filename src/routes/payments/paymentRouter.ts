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
        this.router.post('/payment/add', this.paymentController.addPayment);
        this.router.get(
            '/payment/get/dao/:daoId',

            this.paymentController.getPlatformPaymentsForDAO
        );
        this.router.get(
            '/payment/get/member/:memberId',

            this.paymentController.getPlatformPaymentsForMemember
        );
        this.router.get(
            '/payment/get/task/:taskId',

            this.paymentController.getPaymentForTask
        );
        this.router.get(
            '/payment/get/payment/:paymentId',

            this.paymentController.getPayment
        );
        this.router.post('/payment/update/status', this.paymentController.updateStatus);

        //Provider
        this.router.post('/provider/create', this.providerController.create);
        this.router.get(
            '/provider/get/dao/:daoId',

            this.providerController.getProviderForDao
        );
        this.router.post(
            '/provider/update',

            this.providerController.updateProvider
        );
        this.router.delete(
            '/provider/delete/:providerId',

            this.providerController.deleteProvider
        );
        this.router.get('/provider/get/default/:daoId', this.providerController.getDAODefaultProvider);
        this.router.post('/provider/update/default', this.providerController.updateDefaultProvider);

        this.router.get('/chain/list', this.providerController.getChainList);

        this.app.use('/api', this.router);
    };
}
