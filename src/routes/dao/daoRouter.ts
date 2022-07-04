import express, { Express, Router } from 'express';
import { DAOProfileController } from '../../controllers/daoControllers/dao';
import { DAOMemberController } from '../../controllers/daoControllers/daoMember';
import { DAORoleController } from '../../controllers/daoControllers/daoRole';
import { DAOPartnerController } from '../../controllers/daoControllers/daoPartner';

export class DAORouter {
  app: Express;
  private router: Router;
  private daoProfileController: DAOProfileController;
  private daoMemberController: DAOMemberController;
  private daoPartnerController: DAOPartnerController;
  private daoRoleController: DAORoleController;

  constructor(app: Express) {
    this.app = app;
    this.router = express.Router();
    this.daoProfileController = new DAOProfileController();
    this.daoMemberController = new DAOMemberController();
    this.daoPartnerController = new DAOPartnerController();
    this.daoRoleController = new DAORoleController();
  }

  daoRouter = () => {
    //DAOProfile
    this.router.post('/create', this.daoProfileController.createDaoProfile);
    this.router.get('/get/:daoId', this.daoProfileController.getDaoProfile);
    this.router.post('/update', this.daoProfileController.updateDaoProfile);

    //DAO member
    this.router.post('/member/create', this.daoMemberController.createDaoMember);
    this.router.get('/member/get/:daoId', this.daoMemberController.getDaoMember);
    this.router.delete('/member/delete/:daoId/:memberId', this.daoMemberController.deleteDaoMember);

    //DAO partner
    this.router.post('/partner/create', this.daoPartnerController.createPartner);
    this.router.get('/partner/get/:daoId', this.daoPartnerController.getPartner);
    this.router.delete('/partner/delete/:daoId/:partnerId', this.daoPartnerController.deletePartner);

    //DAO role
    this.router.post('/role/create', this.daoRoleController.createDaoRole);
    this.router.get('/role/get/:daoId', this.daoRoleController.getDaoRole);
    this.router.delete('/role/delete/:daoId/:roleId', this.daoRoleController.deleteRole);

    //Adding the router to the app
    this.app.use('/api/dao', this.router);
  };
}
