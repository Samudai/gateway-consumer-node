import express, { Express, Router } from 'express';
import { GcalController } from '../../controllers/pluginController/gcal';
import { GithubController } from '../../controllers/pluginController/github';
import { NotionController } from '../../controllers/pluginController/notion';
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
        this.router.post('/notion/auth', this.notionController.auth);
        this.router.post('/notion/getalldatabase', this.notionController.getAllDatabase);
        this.router.post('/notion/getdatabaseproperties', this.notionController.getDatabaseProperties);
        this.router.post('/notion/importdatabase', this.notionController.importDatabase);
        this.router.get('/notion/exists/:memberId', this.notionController.isExists);

        this.router.post('/github/auth', this.githubController.auth);
        this.router.get('/github/exists/:memberId', this.githubController.memberExists);

        this.router.post('/githubapp/auth', this.githubController.appauth);
        this.router.get('/githubapp/exists/:daoId', this.githubController.daoExists);
        this.router.get('/githubapp/getrepos/:daoId', this.githubController.getRepos);
        this.router.post('/githubapp/fetchissues', this.githubController.fetchIssues);
        this.router.post('/githubapp/fetchpullrequests', this.githubController.fetchPullRequests);

        //Gcal
        this.router.post('/gcal/auth', this.gcalController.auth);
        this.router.get('/gcal/get/access/:memberId', this.gcalController.getCalAccessForMember);
        this.router.delete('/gcal/delete/access/:memberId', this.gcalController.deleteGcalAccessForMember);

        this.app.use('/api/plugin', this.router);
    };
}
