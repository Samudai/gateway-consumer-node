import express, { Express, Router } from 'express';
import { DAOActivityController } from '../../controllers/activityController/daoActivity';
import { ProjectActivityController } from '../../controllers/activityController/projectActivity';
import { TaskActivityController } from '../../controllers/activityController/taskActivity';
import { MemberActivityController } from '../../controllers/activityController/userActivity';

export class ActivityRouter {
    app: Express;
    private router: Router;

    private daoActivityController: DAOActivityController;
    private projectActivityController: ProjectActivityController;
    private taskActivityController: TaskActivityController;
    private memberActivityController: MemberActivityController;

    constructor(app: Express) {
        this.app = app;
        this.router = express.Router();
        this.daoActivityController = new DAOActivityController();
        this.projectActivityController = new ProjectActivityController();
        this.taskActivityController = new TaskActivityController();
        this.memberActivityController = new MemberActivityController();
    }


    activityRouter = () => { 

        //DAOActivity
        this.router.post('/dao/add', this.daoActivityController.createActivity);4
        this.router.get('/dao/get/:daoId', this.daoActivityController.getDAOActivity);
        this.router.get('/dao/getbyaccess/:daoId/:access', this.daoActivityController.getDAOActivityByAccess);
        this.router.get('/dao/getbyvisibility/:daoId/:visibility', this.daoActivityController.getDAOActivityByVisibility);

        //ProjectActivity
        this.router.post('/project/add', this.projectActivityController.createActivity);
        this.router.get('/project/get/:projectId', this.projectActivityController.getProjectActivity);
        this.router.get('/project/getbyaccess/:projectId/:access', this.projectActivityController.getProjectActivityByAccess);
        this.router.get('/project/getbyvisibility/:projectId/:visibility', this.projectActivityController.getProjectActivityByVisibility);

        //TaskRouter
        this.router.post('/task/add', this.taskActivityController.createActivity);
        this.router.get('/task/get/:projectId/:taskId', this.taskActivityController.getTaskActivity);
        this.router.get('/task/getbyaccess/:projectId/:taskId/:access', this.taskActivityController.getTaskActivityByAccess);
        this.router.get('/task/getbyvisibility/:projectId/:taskId/:visibility', this.taskActivityController.getTaskActivityByVisibility);

        //MemberActivity
        this.router.post('/member/add', this.memberActivityController.createActivity);
        this.router.get('/member/get/:projectId/:memberId', this.memberActivityController.getMemberActivity);
        this.router.get('/member/getbycontext/:memberId/:context', this.memberActivityController.getMemberActivityByContext);

        this.app.use('/api/activity', this.router);
    }
}
