import express, { Express, Router } from 'express';
import { verifyAuth } from '../../middlewares/verifyAuth';
import { requireAuth } from '../../middlewares/requireAuth';
import { TwitterController } from '../../controllers/twitterController/twitter';

export class TwitterRouter {
  app: Express;
  private router: Router;
  private twitterController: TwitterController;

  constructor(app: Express) {
    this.app = app;

    this.router = express.Router();
    this.twitterController = new TwitterController();
  }

  twitterRouter = () => {
    //Project
    this.router.post('/api/twitter/verify', requireAuth, verifyAuth, this.twitterController.verifyTwitterUser);

    this.app.use(this.router);
  };
}
