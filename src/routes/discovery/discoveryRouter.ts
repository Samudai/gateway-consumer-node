import express, { Express, Router } from 'express';
import { DiscoveryController } from '../../controllers/discoveryController/discovery';

export class DiscoveryRouter {
    app: Express;
    public router: Router;
    public discoveryController: DiscoveryController;


    constructor(app: Express) {
        this.app = app;
        this.router = express.Router();
        this.discoveryController = new DiscoveryController();
    }

    discoveryRouter = () => {
        //discovery
        this.router.get(
            '/dao',
            this.discoveryController.discoverDao
        );
        this.router.get(
            '/member',
            this.discoveryController.discoverMember
        );
        this.router.post(
            '/dao/event/create',
            this.discoveryController.createDaoEvent
        )
        this.router.post(
            '/member/event/create',
            this.discoveryController.createMemberEvent
        )

        this.app.use('/api/discovery', this.router);
    };
}
