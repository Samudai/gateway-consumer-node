import express, { Express, Router } from 'express';
import { AccessRoleController } from '../../controllers/amsController/accessRole';
import { ProjectAccessController } from '../../controllers/amsController/projectAccess';
import { requireAuth } from '../../middlewares/requireAuth';
import { adminRoleAuth, memberRoleAuth } from '../../middlewares/roleAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';

export class AccessRouter {
  app: Express;
  private accessRoleRouter: Router;
  private projectAccessRoleRouter: Router;
  private accessRoleController: AccessRoleController;
  private projectAccessController: ProjectAccessController;

  constructor(app: Express) {
    this.app = app;
    this.accessRoleRouter = express.Router();
    this.projectAccessRoleRouter = express.Router();
    this.accessRoleController = new AccessRoleController();
    this.projectAccessController = new ProjectAccessController();
  }

  accessRouter = () => {
    //Access Roles

    this.accessRoleRouter.post(
      '/create',
      adminRoleAuth,
      requireAuth,
      verifyAuth,
      this.accessRoleController.createAccessRole
    );
    this.accessRoleRouter.get(
      '/getall/:guildId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.accessRoleController.getAccessForGuild
    );
    this.accessRoleRouter.get('/:roleId', this.accessRoleController.getAccessRoleById);
    this.accessRoleRouter.post(
      '/update/:guildId',
      adminRoleAuth,
      requireAuth,
      verifyAuth,
      this.accessRoleController.updateAccessRole
    );
    this.accessRoleRouter.delete(
      '/delete/:guildId/:roleId',
      adminRoleAuth,
      requireAuth,
      verifyAuth,
      this.accessRoleController.deleteAccessRole
    );
    this.accessRoleRouter.delete(
      '/delete/:guildId',
      adminRoleAuth,
      requireAuth,
      verifyAuth,
      this.accessRoleController.deleteAccessForGuild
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

    //Adding the accessRoleRouter to the app
    this.app.use('/api/access', this.accessRoleRouter);
    this.app.use('/api/projectaccess', this.projectAccessRoleRouter);
  };
}
