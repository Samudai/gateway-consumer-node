import express, { Express, Router } from 'express';
import { verifyAuth } from '../../middlewares/verifyAuth';
import { requireAuth } from '../../middlewares/requireAuth';
import { ClansController } from '../../controllers/memberController/clans';

export class ClanRouter {
    app: Express;
    private router: Router;
    private clanController: ClansController;

    constructor(app: Express) {
        this.app = app;
        this.router = express.Router();
        this.clanController = new ClansController();
    }

    clanRouter = () => {
        this.router.post('/create', requireAuth, verifyAuth, this.clanController.createClan);
        this.router.post('/addmember', requireAuth, verifyAuth, this.clanController.addClanMember);
        this.router.get('/get/:clanId', requireAuth, verifyAuth, this.clanController.getClan);
        this.router.post('/update', requireAuth, verifyAuth, this.clanController.updateClan);
        this.router.delete('/delete/:clanId', requireAuth, verifyAuth, this.clanController.deleteClan);
        this.router.delete(
            '/removemember/:clanId/:memberId',
            requireAuth,
            verifyAuth,
            this.clanController.removeClanMember
        );
        this.router.get('/get/bymember/:memberId', requireAuth, verifyAuth, this.clanController.getClansByMember);

        //Clan invites
        this.router.post('/invite/create', requireAuth, verifyAuth, this.clanController.createClanInvite);
        this.router.get('/invite/get/:clanId', requireAuth, verifyAuth, this.clanController.getClanInvite);
        this.router.post('/invite/update', requireAuth, verifyAuth, this.clanController.updateClanInvite);
        this.router.delete('/invite/delete/:inviteId', requireAuth, verifyAuth, this.clanController.deleteClanInvite);
        this.router.get(
            '/invite/receiver/:receiverId',
            requireAuth,
            verifyAuth,
            this.clanController.getClanInviteForReceiver
        );

        this.app.use('/api/clan', this.router);
    };
}
