import express, { Express, Router } from 'express';
import { AccessRoleController } from '../../controllers/amsController/accessRole';
import { ProjectAccessController } from '../../controllers/amsController/projectAccess';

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

    this.accessRoleRouter.post('/create', this.accessRoleController.createAccessRole);
    this.accessRoleRouter.get('/getall/:guildId', this.accessRoleController.getAccessForGuild);
    this.accessRoleRouter.get('/:roleId', this.accessRoleController.getAccessRoleById);
    this.accessRoleRouter.post('/update/:guildId', this.accessRoleController.updateAccessRole);
    this.accessRoleRouter.delete('/delete/:guildId/:roleId', this.accessRoleController.deleteAccessRole);
    this.accessRoleRouter.delete('/delete/:guildId', this.accessRoleController.deleteAccessForGuild);

    //Project Access
    this.projectAccessRoleRouter.post('/create', this.projectAccessController.createProjectAccess);
    this.projectAccessRoleRouter.get('/get/:projectId', this.projectAccessController.getProjectAccessForId);
    this.projectAccessRoleRouter.post('/update', this.projectAccessController.updateProjectAccess);
    this.projectAccessRoleRouter.delete('/delete/:projectId', this.projectAccessController.deleteProjectAccess);

    //Adding the accessRoleRouter to the app
    this.app.use('/api/access', this.accessRoleRouter);
    this.app.use('/api/projectaccess', this.projectAccessRoleRouter);
  };
}
