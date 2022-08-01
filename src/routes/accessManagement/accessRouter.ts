import express, { Express, Router } from 'express';
import { AccessController } from '../../controllers/amsController/accessRole';
import { ProjectAccessController } from '../../controllers/amsController/projectAccess';
import { requireAuth } from '../../middlewares/requireAuth';
import { adminRoleAuth, memberRoleAuth } from '../../middlewares/roleAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';

export class AccessRouter {
  app: Express;
  private accessRouter: Router;
  private projectAccessRoleRouter: Router;
  private accessController: AccessController;
  private projectAccessController: ProjectAccessController;

  constructor(app: Express) {
    this.app = app;
    this.accessRouter = express.Router();
    this.projectAccessRoleRouter = express.Router();
    this.accessController = new AccessController();
    this.projectAccessController = new ProjectAccessController();
  }

  accessrouter = () => {
    //Access Roles

    this.accessRouter.post('/create', adminRoleAuth, requireAuth, verifyAuth, this.accessController.createAccess);
    this.accessRouter.get(
      '/get/:daoId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.accessController.getAccessForDAO
    );
    this.accessRouter.post('/update/:', adminRoleAuth, requireAuth, verifyAuth, this.accessController.updateAccessRole);
    this.accessRouter.delete(
      '/delete/:daoId',
      adminRoleAuth,
      requireAuth,
      verifyAuth,
      this.accessController.deleteAccess
    );

    //Project Access
    this.projectAccessRoleRouter.post(
      '/create',
      adminRoleAuth,
      requireAuth,
      verifyAuth,
      this.projectAccessController.createProjectAccess
    );
    this.projectAccessRoleRouter.get(
      '/get/:projectId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.projectAccessController.getProjectAccessForId
    );
    this.projectAccessRoleRouter.post(
      '/update',
      adminRoleAuth,
      requireAuth,
      verifyAuth,
      this.projectAccessController.updateProjectAccess
    );
    this.projectAccessRoleRouter.delete(
      '/delete/:projectId',
      adminRoleAuth,
      requireAuth,
      verifyAuth,
      this.projectAccessController.deleteProjectAccess
    );
    this.projectAccessRoleRouter.post(
      '/get/bymember',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.projectAccessController.getProjectAccessForMember
    );

    //Adding the accessRoleRouter to the app
    this.app.use('/api/access', this.accessRouter);
    this.app.use('/api/projectaccess', this.projectAccessRoleRouter);
  };
}
