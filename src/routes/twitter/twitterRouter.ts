import express, { Express, Router } from 'express';
import { TwitterController } from '../../controllers/twitterController/twitter';

// import { requireAuth } from '../../middlewares/requireAuth';
// import { verifyAuth } from '../../middlewares/verifyAuth';
import { requireVerifyAuth } from '../../helper/injectionHelper';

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
        this.router.post('/api/twitter/verify', requireVerifyAuth, this.twitterController.verifyTwitterUser);
        // this.router.post(
        //     '/api/twitter/add/featured',
        //     manageDaoAccess,
        //     requireAuth,
        //     verifyAuth,
        //     this.twitterController.addFeaturedTweet
        // );
        this.router.get(
            '/api/twitter/get/featured/:linkId',
            // viewAccess,
            // requireAuth,
            // verifyAuth,
            this.twitterController.getFeaturedTweet
        );

        // this.router.post(s
        //     '/api/twitter/update/featured',
        //     manageDaoAccess,
        //     requireAuth,
        //     verifyAuth,
        //     this.twitterController.updateFeaturedTweet
        // );

        this.app.use(this.router);
    };
}
