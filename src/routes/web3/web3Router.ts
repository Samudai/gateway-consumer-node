import express, { Express, Router } from 'express';
import { verifyAuth } from '../../middlewares/verifyAuth';
import { requireAuth } from '../../middlewares/requireAuth';
import { TokenGatingController } from '../../controllers/web3Controller/tokenGatingController';
import { VerifiableCredController } from '../../controllers/web3Controller/verifiableCredController';
import { manageDaoAccess, viewAccess } from '../../middlewares/DAORoleAuth';

export class Web3Router {
    app: Express;
    private router: Router;
    private tokenGatingController: TokenGatingController;
    private verifiableCredController: VerifiableCredController;

    constructor(app: Express) {
        this.app = app;

        this.router = express.Router();
        this.tokenGatingController = new TokenGatingController();
        this.verifiableCredController = new VerifiableCredController();
    }

    web3Router = () => {
        //Project
        this.router.post(
            '/api/web3/tokengating/add',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.tokenGatingController.addTokenGating
        );
        this.router.get(
            '/api/web3/tokengating/get/:daoId',
            viewAccess,
            requireAuth,
            verifyAuth,
            this.tokenGatingController.getTokenGating
        );
        this.router.delete(
            '/api/web3/tokengating/delete/:daoId',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.tokenGatingController.deleteTokenGating
        );

        //VerifiableCred
        this.router.post(
            '/api/web3/verifiablecred/add',
            requireAuth,
            verifyAuth,
            this.verifiableCredController.addVerifiableCred
        );
        this.router.get(
            '/api/web3/verifiablecred/get/:memberId',
            requireAuth,
            verifyAuth,
            this.verifiableCredController.getVerifiableCred
        );

        this.app.use(this.router);
    };
}
