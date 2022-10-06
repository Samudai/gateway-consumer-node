import express, { Express, Router } from 'express';
import { PaymentController } from '../../controllers/paymentController/payment';
import { ProviderController } from '../../controllers/paymentController/provider';
import { manageDaoAccess, viewAccess } from '../../middlewares/DAORoleAuth';
import { requireAuth } from '../../middlewares/requireAuth';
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
        this.router.post('/payment/add', manageDaoAccess, requireAuth, verifyAuth, this.paymentController.addPayment);
        this.router.get(
            '/payment/get/dao/:daoId',
            viewAccess,
            requireAuth,
            verifyAuth,
            this.paymentController.getPlatformPaymentsForDAO
        );
        this.router.get(
            '/payment/get/member/:memberId',
            requireAuth,
            verifyAuth,
            this.paymentController.getPlatformPaymentsForMemember
        );
        this.router.get('/payment/get/task/:taskId', requireAuth, verifyAuth, this.paymentController.getPaymentForTask);
        this.router.get('/payment/get/payment/:paymentId', requireAuth, verifyAuth, this.paymentController.getPayment);
        this.router.post('/payment/update/status', requireAuth, verifyAuth, this.paymentController.updateStatus);

        //Provider
        this.router.post('/provider/create', manageDaoAccess, requireAuth, verifyAuth, this.providerController.create);
        this.router.get('/provider/get/dao/:daoId', requireAuth, verifyAuth, this.providerController.getProviderForDao);
        this.router.post(
            '/provider/update',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.providerController.updateProvider
        );
        this.router.delete(
            '/provider/delete/:providerId',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.providerController.deleteProvider
        );
        this.router.get(
            '/provider/get/default/:daoId',
            requireAuth,
            verifyAuth,
            this.providerController.getDAODefaultProvider
        );
        this.router.post(
            '/provider/update/default',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.providerController.updateDefaultProvider
        );

        this.router.get('/chain/list', requireAuth, verifyAuth, this.providerController.getChainList);

        this.app.use('/api', this.router);
    };
}
