import express, { Express, Router } from 'express';
import { GithubController } from '../../controllers/pluginController/github';
import { NotionController } from '../../controllers/pluginController/notion';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';

export class PluginRouter {
  app: Express;
  private router: Router;
  private notionController: NotionController;
  private githubController: GithubController;

  constructor(app: Express) {
    this.app = app;
    this.router = express.Router();
    this.notionController = new NotionController();
    this.githubController = new GithubController();
  }

  pluginRouter = () => {
    // Plugin
    this.router.post('/notion/auth', requireAuth, verifyAuth, this.notionController.auth);
    this.router.post('/notion/getalldatabase', requireAuth, verifyAuth, this.notionController.getAllDatabase);
    this.router.post('/notion/getdatabaseproperties', requireAuth, verifyAuth, this.notionController.getDatabaseProperties);
    this.router.post('/notion/importdatabase', requireAuth, verifyAuth, this.notionController.importDatabase);
      
    this.router.post('/github/auth', requireAuth, verifyAuth, this.githubController.auth);
    
    this.router.post('/githubapp/auth', requireAuth, verifyAuth, this.githubController.appauth);
      
    this.app.use('/api/plugin', this.router);
  };
}
