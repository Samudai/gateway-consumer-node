import express, { Express, Router } from 'express';
import { LoginController } from '../../controllers/memberController/login';
import { MemberController } from '../../controllers/memberController/member';
import { SignupController } from '../../controllers/memberController/signup';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';
// import { requireAuth } from '../../middlewares/requireA } from '../../middlewares/verifyAuth';

export class MemberRouter {
    app: Express;
    private router: Router;
    private loginController: LoginController;
    private signupController: SignupController;
    private memberController: MemberController;

    constructor(app: Express) {
        this.app = app;
        this.router = express.Router();
        this.loginController = new LoginController();
        this.signupController = new SignupController();
        this.memberController = new MemberController();
    }

    memberRouter = () => {
        //Login - 1
        this.router.post('/login', this.loginController.login);
        //this.router.get('/login/nonce', this.loginController.getNonce);

        //Signup - 1
        this.router.post('/linkdiscord', this.signupController.linkDiscord);

        //Onboarding - 1
        this.router.post('/completeOnboarding', this.signupController.completeMemberOnboarding);

        //Member -
        this.router.post('/fetch', requireAuth, verifyAuth, this.memberController.fetchMember);
        this.router.post('/getmembers', requireAuth, verifyAuth, this.memberController.getMembersBulk);
        this.router.post('/update', requireAuth, verifyAuth, this.memberController.updateMember);
        this.router.delete('/delete/:memberId', requireAuth, verifyAuth, this.memberController.deleteMember);
        this.router.get('/checkusername/:username', this.memberController.checkUserName);
        this.router.post('/discovercaptain', requireAuth, verifyAuth, this.memberController.discoverCaptain);
        this.router.post('/discovermember', requireAuth, verifyAuth, this.memberController.discoverMember);
        this.router.post('/update/ceramic', requireAuth, verifyAuth, this.memberController.updateCeramicStream);
        this.router.post('/update/subdomain', requireAuth, verifyAuth, this.memberController.updateSubdomainForMember);
        this.router.post('/update/skills', requireAuth, verifyAuth, this.memberController.updateSkillsForMember);

        //skill
        //this.router.post('/skill/create', this.memberController.createMemberSkill);
        this.router.get('/skill/getall', requireAuth, verifyAuth, this.memberController.listSkills);
        //this.router.delete('/skill/delete/:skillId', this.memberController.deleteSkill);

        //Profile photo
        this.router.post('/uploadProfilePicture', this.memberController.createProfilePicture);

        this.router.post('/onboarding', this.memberController.updateOnBoarding);
        //Adding the router to the app

        //socials
        this.router.post('/social/create', this.memberController.createMemberSocial);
        this.router.get('/social/get/:memberId', requireAuth, verifyAuth, this.memberController.getMemberSocial);
        this.router.post('/social/update', requireAuth, verifyAuth, this.memberController.updateMemberSocial);
        this.router.delete(
            '/social/delete/:socialId',
            requireAuth,
            verifyAuth,
            this.memberController.deleteMemberSocial
        );

        //wallet
        this.router.post('/wallet/create', requireAuth, verifyAuth, this.memberController.createWallet);
        this.router.get('/wallet/default/:memberId', requireAuth, verifyAuth, this.memberController.getDefaultWallet);
        this.router.post('/wallet/update', requireAuth, verifyAuth, this.memberController.updateWallet);
        this.router.delete(
            '/wallet/delete/:memberId/:walletAddress',
            requireAuth,
            verifyAuth,
            this.memberController.deleteWalletForMember
        );

        //connection
        this.router.post('/connection/create', requireAuth, verifyAuth, this.memberController.createConnection);
        this.router.get(
            '/connection/receiver/:memberId',
            requireAuth,
            verifyAuth,
            this.memberController.listbyReceiver
        );
        this.router.get('/connection/sender/:memberId', requireAuth, verifyAuth, this.memberController.listbySender);
        this.router.get(
            '/connection/list/:memberId',
            requireAuth,
            verifyAuth,
            this.memberController.getConnectionsByMemberId
        );
        this.router.post('/connection/update', requireAuth, verifyAuth, this.memberController.updateConnection);
        this.router.delete(
            '/connection/delete/:senderId/:receiverId',
            requireAuth,
            verifyAuth,
            this.memberController.deleteConnection
        );
        this.router.get('/connection/status/:viewerId/:memberId', requireAuth, verifyAuth, this.memberController.getConnectionStatus);

        //Review
        this.router.post('/review/create', requireAuth, verifyAuth, this.memberController.createReview);
        this.router.get('/review/get/:memberId', requireAuth, verifyAuth, this.memberController.listReview);
        this.router.get(
            '/review/get/byreviewer/:reviewerId',
            requireAuth,
            verifyAuth,
            this.memberController.listByReviewerId
        );
        this.router.delete('/review/delete/:reviewId', requireAuth, verifyAuth, this.memberController.deleteReview);

        this.app.use('/api/member', this.router);
    };
}
