import express, { Express, Router } from 'express';
import { DAOProfileController } from '../../controllers/daoControllers/dao';
import { DAOMemberController } from '../../controllers/daoControllers/daoMember';
import { DAORoleController } from '../../controllers/daoControllers/daoRole';
import { DAOPartnerController } from '../../controllers/daoControllers/daoPartner';
import { DAOPartnerSocialController } from '../../controllers/daoControllers/daoPartnerSocial';
import { DAOSocialController } from '../../controllers/daoControllers/daoSocial';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';
import { adminRoleAuth } from '../../middlewares/roleAuth';

export class DAORouter {
  app: Express;
  private router: Router;
  private daoMemberRouter: Router;
  private daoProfileController: DAOProfileController;
  private daoMemberController: DAOMemberController;
  private daoPartnerController: DAOPartnerController;
  private daoRoleController: DAORoleController;
  private daoSocialController: DAOSocialController;
  private DAOPartnerSocialController: DAOPartnerSocialController;

  constructor(app: Express) {
    this.app = app;
    this.router = express.Router();
    this.daoMemberRouter = express.Router();
    this.daoProfileController = new DAOProfileController();
    this.daoMemberController = new DAOMemberController();
    this.daoPartnerController = new DAOPartnerController();
    this.daoRoleController = new DAORoleController();
    this.daoSocialController = new DAOSocialController();
    this.DAOPartnerSocialController = new DAOPartnerSocialController();
  }

  daoRouter = () => {
    //DAOProfile
    this.router.post('/create', requireAuth, verifyAuth, this.daoProfileController.createDaoProfile);
    this.router.get('/get/:daoId', requireAuth, verifyAuth, this.daoProfileController.getDaoProfile);
    this.router.get('/getbyguildid/:guildId', requireAuth, verifyAuth, this.daoProfileController.getDaobyGuildId);
    this.router.get('/getformember/:memberId', requireAuth, verifyAuth, this.daoProfileController.getDaoForMember);
    this.router.post('/update', adminRoleAuth, requireAuth, verifyAuth, this.daoProfileController.updateDaoProfile);
    this.router.delete('/delete/:daoId', adminRoleAuth, requireAuth, verifyAuth, this.daoProfileController.deleteDao);

    //DAO member
    this.router.post('/member/create', requireAuth, verifyAuth, this.daoMemberController.createDaoMember);
    this.router.get('/member/get/:daoId', requireAuth, verifyAuth, this.daoMemberController.getDaoMember);
    this.router.delete(
      '/member/delete/:daoId/:memberId',
      adminRoleAuth,
      requireAuth,
      verifyAuth,
      this.daoMemberController.deleteDaoMember
    );
    this.router.post('/member/createbulk', requireAuth, verifyAuth, this.daoMemberController.createBulkDaoMember);
    this.router.post('/member/addrole', requireAuth, verifyAuth, this.daoMemberController.addMemberDiscordRoles);

    //DAO partner
    this.router.post('/partner/create', requireAuth, verifyAuth, this.daoPartnerController.createPartner);
    this.router.get('/partner/get/:daoId', requireAuth, verifyAuth, this.daoPartnerController.getPartner);
    this.router.delete(
      '/partner/delete/:daoId/:partnerId',
      adminRoleAuth,
      requireAuth,
      verifyAuth,
      this.daoPartnerController.deletePartner
    );

    //DAO role
    this.router.post('/role/create', requireAuth, verifyAuth, this.daoRoleController.createDaoRole);
    this.router.get('/role/get/:daoId', requireAuth, verifyAuth, this.daoRoleController.getDaoRole);
    this.router.delete(
      '/role/delete/:daoId/:roleId',
      adminRoleAuth,
      requireAuth,
      verifyAuth,
      this.daoRoleController.deleteRole
    );
    this.router.post('/role/createbulk', requireAuth, verifyAuth, this.daoRoleController.createBulkRole);
    this.router.post('/role/update', requireAuth, verifyAuth, this.daoRoleController.updateRole);
    this.router.post('/role/updatediscord', requireAuth, verifyAuth, this.daoRoleController.updateDiscordRole);

    //DAO social
    this.router.post('/social/create', this.daoSocialController.createSocial);
    this.router.get('/social/get/:daoId', this.daoSocialController.getSocial);
    this.router.post('/social/update', this.daoSocialController.updateSocial);
    this.router.delete('/social/delete/:daoId/:socialId', this.daoSocialController.deleteSocial);

    //DAO partner social
    this.router.post('/partnersocial/create', this.DAOPartnerSocialController.createPartnerSocial);
    this.router.get('/partnersocial/get/:daoId', this.DAOPartnerSocialController.getPartnerSocial);
    this.router.delete(
      '/partnersocial/delete/:daoId/:partnerSocialId',
      this.DAOPartnerSocialController.deletePartnerSocial
    );
    this.router.post('/partnersocial/update', this.DAOPartnerSocialController.updatePartnerSocial);

    //Adding the router to the app
    this.app.use('/api/dao', this.router);
  };
}
