import express, { Express, Router } from 'express';
import { AccessController } from '../../controllers/amsController/accessRole';
import { ProjectAccessController } from '../../controllers/amsController/projectAccess';
import { manageDaoAccess, manageProjectAccess, viewAccess } from '../../middlewares/DAORoleAuth';
import { requireAuth } from '../../middlewares/requireAuth';
//import {} from '../../middlewares/DAORoleAuth';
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
        this.accessRouter.post('/create', manageDaoAccess, requireAuth, verifyAuth, this.accessController.createAccess);
        this.accessRouter.get(
            '/get/:daoId',
            // viewAccess,
            // requireAuth,
            // verifyAuth,
            this.accessController.getAccessForDAO
        );
        this.accessRouter.post(
            '/update',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.accessController.updateAccessRole
        );
        this.accessRouter.delete(
            '/delete/:daoId',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.accessController.deleteAccess
        );
        this.accessRouter.get('/:daoId/:memberId', verifyAuth, requireAuth, this.accessController.getAccessForMember);

        //Project Access
        this.projectAccessRoleRouter.post(
            '/create',
            manageProjectAccess,
            requireAuth,
            verifyAuth,
            this.projectAccessController.createProjectAccess
        );
        this.projectAccessRoleRouter.get(
            '/get/:projectId',
            // viewAccess,
            // requireAuth,
            // verifyAuth,
            this.projectAccessController.getProjectAccessForProjectId
        );
        this.projectAccessRoleRouter.post(
            '/update',
            // manageProjectAccess,
            // requireAuth,
            // verifyAuth,
            this.projectAccessController.updateProjectAccess
        );
        this.projectAccessRoleRouter.delete(
            '/delete/:projectId',
            manageProjectAccess,
            requireAuth,
            verifyAuth,
            this.projectAccessController.deleteProjectAccess
        );
        this.projectAccessRoleRouter.post(
            '/get/bymember',
            requireAuth,
            verifyAuth,
            this.projectAccessController.getProjectAccessForMember
        );

        this.projectAccessRoleRouter.post(
            '/update/access',
            manageProjectAccess,
            requireAuth,
            verifyAuth,
            this.projectAccessController.updateProjectAccessVisbility
        );

        //Adding the accessRoleRouter to the app
        this.app.use('/api/access', this.accessRouter);
        this.app.use('/api/projectaccess', this.projectAccessRoleRouter);
    };
}
