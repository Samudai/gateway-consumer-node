import express, { Express, Router } from 'express';
import { DiscussionController } from '../../controllers/discussionController/discussion';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';

export class DiscussionRouter {
    app: Express;
    private router: Router;
    private discussionController: DiscussionController;

    constructor(app: Express) {
        this.app = app;
        this.router = express.Router();
        this.discussionController = new DiscussionController();
    }

    discussionRouter = () => {
        this.router.post('/create', requireAuth, verifyAuth, this.discussionController.create);
        this.router.post('/update', requireAuth, verifyAuth, this.discussionController.update);
        this.router.post('/close', requireAuth, verifyAuth, this.discussionController.close);
        this.router.get('/get/:discussionId', requireAuth, verifyAuth, this.discussionController.getDiscussionById);
        this.router.get('/getall/:daoId', requireAuth, verifyAuth, this.discussionController.getDiscussionByDAO);
        this.router.get('/byproposal/:proposalId', requireAuth, verifyAuth, this.discussionController.getDiscussionByProposal);
        this.router.get('/getfor/:memberId', requireAuth, verifyAuth, this.discussionController.getDiscussionForMember);

        this.router.post('/message/create', requireAuth, verifyAuth, this.discussionController.createMessage);
        this.router.get('/message/:discussionId', requireAuth, verifyAuth, this.discussionController.getMessages);

        this.router.post('/participant/add', requireAuth, verifyAuth, this.discussionController.addParticipant);
        this.router.post('/participant/remove', requireAuth, verifyAuth, this.discussionController.removeParticipant);
        this.router.get(
            '/isparticipant/:discussionId/:memberId',
            requireAuth,
            verifyAuth,
            this.discussionController.isParticipant
        );
        this.router.get(
            '/participant/:discussionId',
            requireAuth,
            verifyAuth,
            this.discussionController.getParticipants
        );

        this.app.use('/api/discussion', this.router);
    };
}
