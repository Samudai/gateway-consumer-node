import express, { Express, Router } from 'express';
import { DiscussionController } from '../../controllers/discussionController/discussion';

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
        this.router.post('/create', this.discussionController.create);
        this.router.post('/update', this.discussionController.update);
        this.router.post('/close', this.discussionController.close);
        this.router.get('/getall/:daoId', this.discussionController.getDiscussion);
        this.router.get('/getfor/:memberId', this.discussionController.getDiscussionForMember);

        this.router.post('/message/create', this.discussionController.createMessage);
        this.router.get('/message/:discussionId', this.discussionController.getMessages);

        this.router.post('/participant/add', this.discussionController.addParticipant);
        this.router.post('/participant/remove', this.discussionController.removeParticipant);
        this.router.get('/isparticipant/:discussionId/:memberId', this.discussionController.isParticipant);
        this.router.get('/participant/:discussionId', this.discussionController.getParticipants);

        this.app.use('/api/discussion', this.router);
    };
}
