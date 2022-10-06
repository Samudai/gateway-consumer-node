import express, { Express, Router } from 'express';
import { GcalController } from '../../controllers/pluginController/gcal';
import { GithubController } from '../../controllers/pluginController/github';
import { NotionController } from '../../controllers/pluginController/notion';
import { manageDaoAccess } from '../../middlewares/DAORoleAuth';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';

export class PluginRouter {
    app: Express;
    private router: Router;
    private notionController: NotionController;
    private githubController: GithubController;
    private gcalController: GcalController;

    constructor(app: Express) {
        this.app = app;
        this.router = express.Router();
        this.notionController = new NotionController();
        this.githubController = new GithubController();
        this.gcalController = new GcalController();
    }

    pluginRouter = () => {
        // Plugin
        this.router.post('/notion/auth', requireAuth, verifyAuth, this.notionController.auth);
        this.router.post('/notion/getalldatabase', requireAuth, verifyAuth, this.notionController.getAllDatabase);
        this.router.post(
            '/notion/getdatabaseproperties',
            requireAuth,
            verifyAuth,
            this.notionController.getDatabaseProperties
        );
        this.router.post('/notion/importdatabase', requireAuth, verifyAuth, this.notionController.importDatabase);
        this.router.get('/notion/exists/:memberId', requireAuth, verifyAuth, this.notionController.isExists);

        this.router.post('/github/auth', requireAuth, verifyAuth, this.githubController.auth);
        this.router.get('/github/exists/:memberId', requireAuth, verifyAuth, this.githubController.memberExists);

        this.router.post('/githubapp/auth', requireAuth, verifyAuth, this.githubController.appauth);
        this.router.get('/githubapp/exists/:daoId', requireAuth, verifyAuth, this.githubController.daoExists);
        this.router.get('/githubapp/getrepos/:daoId', requireAuth, verifyAuth, this.githubController.getRepos);
        this.router.post('/githubapp/fetchissues', requireAuth, verifyAuth, this.githubController.fetchIssues);
        this.router.post(
            '/githubapp/fetchpullrequests',
            requireAuth,
            verifyAuth,
            this.githubController.fetchPullRequests
        );

        //Gcal
        this.router.post('/gcal/auth', requireAuth, verifyAuth, this.gcalController.auth);
        this.router.get(
            '/gcal/get/access/:memberId',
            requireAuth,
            verifyAuth,
            this.gcalController.getCalAccessForMember
        );
        this.router.delete(
            '/gcal/delete/access/:memberId',
            requireAuth,
            verifyAuth,
            this.gcalController.deleteGcalAccessForMember
        );

        this.app.use('/api/plugin', this.router);
    };
}
