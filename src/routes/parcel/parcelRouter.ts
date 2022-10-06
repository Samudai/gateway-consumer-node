import express, { Express, Router } from 'express';
import { ParcelController } from '../../controllers/parcelController/parcel';
import { manageDaoAccess, viewAccess } from '../../middlewares/DAORoleAuth';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';

export class ParcelRouter {
    app: Express;
    private router: Router;

    private parcelController: ParcelController;

    constructor(app: Express) {
        this.app = app;
        this.router = express.Router();
        this.parcelController = new ParcelController();
    }

    parcelRouter = () => {
        this.router.post('/parcel/create', manageDaoAccess, requireAuth, verifyAuth, this.parcelController.createTx);
        this.router.post(
            '/parcel/get/balance',
            viewAccess,
            requireAuth,
            verifyAuth,
            this.parcelController.getSafeBalance
        );
        this.router.post('/parcel/get/safes', viewAccess, requireAuth, verifyAuth, this.parcelController.getSafes);
        this.router.post(
            '/parcel/get/safeInfo',
            viewAccess,
            requireAuth,
            verifyAuth,
            this.parcelController.getSafeInfo
        );
        this.router.post(
            '/parcel/get/status',
            viewAccess,
            requireAuth,
            verifyAuth,
            this.parcelController.getProposalStatus
        );

        this.app.use('/api', this.router);
    };
}
