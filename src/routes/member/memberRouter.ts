import express, { Express, Router } from 'express';
import { LoginController } from '../../controllers/memberController/login';
import { MemberController } from '../../controllers/memberController/member';
import { SignupController } from '../../controllers/memberController/signup';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';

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
    //Login
    this.router.post('/login', this.loginController.login);
    //this.router.get('/login/nonce', this.loginController.getNonce);

    //Signup
    this.router.post('/signup', this.signupController.signup);
    this.router.post('/linkdiscord', this.signupController.linkDiscord);

    //Onboarding
    this.router.post('/completeOnboarding', this.signupController.completeMemberOnboarding);

    //Logout
    this.router.get('/logout', requireAuth, verifyAuth, this.loginController.logout);

    //Member
    this.router.post('/addwallet', requireAuth, verifyAuth, this.memberController.addWallet);
    this.router.get('/:memberId', requireAuth, verifyAuth, this.memberController.getMemberById);
    this.router.post('/getmembers', requireAuth, verifyAuth, this.memberController.getMembersBulk);
    this.router.get(
      '/searchbywallet/:wallet_address',
      requireAuth,
      verifyAuth,
      this.memberController.getMemberByWalletAddress
    );
    this.router.get('/discord/:discordId', requireAuth, verifyAuth, this.memberController.getMemberbyDiscordId);
    this.router.post('/update', requireAuth, verifyAuth, this.memberController.updateMember);
    this.router.delete('/delete/:memberId', requireAuth, verifyAuth, this.memberController.deleteMember);
    this.router.get('/getbydiscordid/:discord_id', requireAuth, verifyAuth, this.memberController.getMemberbyDiscordId);
    this.router.get('/checkusername/:username', this.memberController.checkUserName);
    this.router.post('/filter', requireAuth, verifyAuth, this.memberController.filterMember);
    //skill
    this.router.post('/skill/create', this.memberController.createMemberSkill);
    this.router.get('/skill/getall', this.memberController.listSkills);
    this.router.delete('/skill/delete/:skillId', this.memberController.deleteSkill);

    //Profile photo
    this.router.post('/uploadProfilePicture', this.memberController.createProfilePicture);

    this.router.post('/onboarding', this.memberController.updateOnBoarding);
    //Adding the router to the app

    //socials
    this.router.post('/social/create', this.memberController.createMemberSocial);
    this.router.get('/social/get/:memberId', this.memberController.getMemberSocial);
    this.router.post('/social/update', this.memberController.updateMemberSocial);
    this.router.delete('/social/delete/:socialId', this.memberController.deleteMemberSocial);

    this.app.use('/api/member', this.router);
  };
}
