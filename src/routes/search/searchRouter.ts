import express, { Express, Router } from 'express';
import { SearchController } from '../../controllers/searchController/search';
import { verifyAuth } from '../../middlewares/verifyAuth';
import { requireAuth } from '../../middlewares/requireAuth';

export class SearchRouter {
    app: Express;
    public router: express.Router;
    public searchController: SearchController;

    constructor(app: Express) {
        this.app = app;
        this.router = express.Router();

        this.searchController = new SearchController();
    }

    searchRouter = () => {
        this.router.get('/member/:query', verifyAuth, this.searchController.memberSearch);
        this.router.get('/dao/:query', verifyAuth, this.searchController.daoSearch);
        this.router.get('/daomember/:daoId', verifyAuth, this.searchController.daoMemberSearch);
        this.router.get('/project/:query', verifyAuth, this.searchController.projectSearch);

        this.app.use('/api/search', this.router);
    };
}
