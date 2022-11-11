import express, { Express, Router } from 'express';
import { MemberConnectionController } from '../../controllers/memberController/connections';
import { MemberDiscoveryController } from '../../controllers/memberController/discovery';
import { LoginController } from '../../controllers/memberController/login';
import { MemberController } from '../../controllers/memberController/member';
import { MemberReviewController } from '../../controllers/memberController/reviews';
import { SignupController } from '../../controllers/memberController/signup';
import { MemberSocialsController } from '../../controllers/memberController/socials';
import { MemberWalletController } from '../../controllers/memberController/wallet';
import { MemberRewardController } from '../../controllers/memberController/rewards';

import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';
// import { requireAuth } from '../../middlewares/requireA } from '../../middlewares/verifyAuth';

export class MemberRouter {
    app: Express;
    private router: Router;
    private loginController: LoginController;
    private signupController: SignupController;
    private memberController: MemberController;
    private memberWalletController: MemberWalletController;
    private memberDiscoveryController: MemberDiscoveryController;
    private memberConnectionController: MemberConnectionController;
    private memberSocialsController: MemberSocialsController;
    private memberReviewController: MemberReviewController;
    private memberRewardController: MemberRewardController;

    constructor(app: Express) {
        this.app = app;
        this.router = express.Router();

        this.loginController = new LoginController();
        this.signupController = new SignupController();
        this.memberController = new MemberController();
        this.memberWalletController = new MemberWalletController();
        this.memberDiscoveryController = new MemberDiscoveryController();
        this.memberConnectionController = new MemberConnectionController();
        this.memberSocialsController = new MemberSocialsController();
        this.memberReviewController = new MemberReviewController();
        this.memberRewardController = new MemberRewardController();
    }

    memberRouter = () => {
        //Login - 1
        this.router.post('/login', this.loginController.login);
        this.router.post('/demo/login', this.loginController.demoLogin);
        //this.router.get('/login/nonce', this.loginController.getNonce);

        //Signup - 1
        this.router.post('/linkdiscord', this.signupController.linkDiscord);
        this.router.get('/listadminguilds/:memberId', this.signupController.listAdminGuilds);

        //Onboarding - 1
        this.router.post('/completeOnboarding', this.signupController.completeMemberOnboarding);

        //Member -
        this.router.post('/fetch', requireAuth, verifyAuth, this.memberController.fetchMember);
        this.router.post('/getmembers', requireAuth, verifyAuth, this.memberController.getMembersBulk);
        this.router.post('/update', requireAuth, verifyAuth, this.memberController.updateMember);
        this.router.delete('/delete/:memberId', requireAuth, verifyAuth, this.memberController.deleteMember);
        this.router.get('/checkusername/:username', this.memberController.checkUserName);
        this.router.post('/update/ceramic', requireAuth, verifyAuth, this.memberController.updateCeramicStream);
        this.router.post('/update/subdomain', requireAuth, verifyAuth, this.memberController.updateSubdomainForMember);
        this.router.get(
            '/get/invitecount/:memberId',
            requireAuth,
            verifyAuth,
            this.memberController.getInviteCountForMember
        );

        //Discovery
        this.router.post('/discovercaptain', requireAuth, verifyAuth, this.memberDiscoveryController.discoverCaptain);
        this.router.post('/discovermember', requireAuth, verifyAuth, this.memberDiscoveryController.discoverMember);

        //skill
        //this.router.post('/skill/create', this.memberController.createMemberSkill);
        this.router.get('/skill/getall', requireAuth, verifyAuth, this.memberController.listSkills);
        this.router.post('/update/skills', requireAuth, verifyAuth, this.memberController.updateSkillsForMember);

        //Profile photo
        this.router.post('/uploadProfilePicture', this.memberController.createProfilePicture);
        this.router.post('/update/pfp', requireAuth, verifyAuth, this.memberController.updateProfilePicture);

        this.router.post('/onboarding', this.memberController.updateOnBoarding);
        //Adding the router to the app

        //socials
        this.router.post('/social/create', this.memberSocialsController.createMemberSocial);
        this.router.get('/social/get/:memberId', requireAuth, verifyAuth, this.memberSocialsController.getMemberSocial);
        this.router.post('/social/update', requireAuth, verifyAuth, this.memberSocialsController.updateMemberSocial);
        this.router.delete(
            '/social/delete/:socialId',
            requireAuth,
            verifyAuth,
            this.memberSocialsController.deleteMemberSocial
        );

        //wallet
        this.router.post('/wallet/create', requireAuth, verifyAuth, this.memberWalletController.createWallet);
        this.router.get(
            '/wallet/default/:memberId',
            requireAuth,
            verifyAuth,
            this.memberWalletController.getDefaultWallet
        );
        this.router.post('/wallet/update', requireAuth, verifyAuth, this.memberWalletController.updateWallet);
        this.router.delete(
            '/wallet/delete/:memberId/:walletAddress',
            requireAuth,
            verifyAuth,
            this.memberWalletController.deleteWalletForMember
        );

        //connection
        this.router.post(
            '/connection/create',
            requireAuth,
            verifyAuth,
            this.memberConnectionController.createConnection
        );
        this.router.get(
            '/connection/receiver/:memberId',
            requireAuth,
            verifyAuth,
            this.memberConnectionController.listbyReceiver
        );
        this.router.get(
            '/connection/sender/:memberId',
            requireAuth,
            verifyAuth,
            this.memberConnectionController.listbySender
        );
        this.router.get(
            '/connection/list/:memberId',
            requireAuth,
            verifyAuth,
            this.memberConnectionController.getConnectionsByMemberId
        );
        this.router.post(
            '/connection/update',
            requireAuth,
            verifyAuth,
            this.memberConnectionController.updateConnection
        );
        this.router.delete(
            '/connection/delete/:senderId/:receiverId',
            requireAuth,
            verifyAuth,
            this.memberConnectionController.deleteConnection
        );
        this.router.get(
            '/connection/status/:viewerId/:memberId',
            requireAuth,
            verifyAuth,
            this.memberConnectionController.getConnectionStatus
        );

        //Review
        this.router.post('/review/create', requireAuth, verifyAuth, this.memberReviewController.createReview);
        this.router.get('/review/get/:memberId', requireAuth, verifyAuth, this.memberReviewController.listReview);
        this.router.get(
            '/review/get/byreviewer/:reviewerId',
            requireAuth,
            verifyAuth,
            this.memberReviewController.listByReviewerId
        );
        this.router.delete(
            '/review/delete/:reviewId',
            requireAuth,
            verifyAuth,
            this.memberReviewController.deleteReview
        );

        //Reward
        this.router.post('/reward/create', requireAuth, verifyAuth, this.memberRewardController.createReward);
        this.router.get(
            '/reward/get/:memberId',
            requireAuth,
            verifyAuth,
            this.memberRewardController.getRewardsForMember
        );

        this.app.use('/api/member', this.router);
    };
}
