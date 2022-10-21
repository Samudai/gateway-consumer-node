import express, { Express, Router } from 'express';
import { DAOActivityController } from '../../controllers/activityController/daoActivity';
import { OnboardingController } from '../../controllers/activityController/onboarding';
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
    private onboardingController: OnboardingController;

    constructor(app: Express) {
        this.app = app;
        this.router = express.Router();
        this.daoActivityController = new DAOActivityController();
        this.projectActivityController = new ProjectActivityController();
        this.taskActivityController = new TaskActivityController();
        this.memberActivityController = new MemberActivityController();
        this.onboardingController = new OnboardingController();
    }

    activityRouter = () => {
        //DAOActivity
        this.router.post('/activity/dao/add', this.daoActivityController.createActivity);
        this.router.get('/activity/dao/get/:daoId', this.daoActivityController.getDAOActivity);
        this.router.get('/activity/dao/getbyaccess/:daoId/:access', this.daoActivityController.getDAOActivityByAccess);
        this.router.get(
            '/activity/dao/getbyvisibility/:daoId/:visibility',
            this.daoActivityController.getDAOActivityByVisibility
        );

        //ProjectActivity
        this.router.post('/activity/project/add', this.projectActivityController.createActivity);
        this.router.get('/activity/project/get/:projectId', this.projectActivityController.getProjectActivity);
        this.router.get(
            '/activity/project/getbyaccess/:projectId/:access',
            this.projectActivityController.getProjectActivityByAccess
        );
        this.router.get(
            '/activity/project/getbyvisibility/:projectId/:visibility',
            this.projectActivityController.getProjectActivityByVisibility
        );

        //TaskRouter
        this.router.post('/activity/task/add', this.taskActivityController.createActivity);
        this.router.get('/activity/task/get/:projectId/:taskId', this.taskActivityController.getTaskActivity);
        this.router.get(
            '/activity/task/getbyaccess/:projectId/:taskId/:access',
            this.taskActivityController.getTaskActivityByAccess
        );
        this.router.get(
            '/activity/task/getbyvisibility/:projectId/:taskId/:visibility',
            this.taskActivityController.getTaskActivityByVisibility
        );

        //MemberActivity
        this.router.post('/activity/member/add', this.memberActivityController.createActivity);
        this.router.get('/activity/member/get/:projectId/:memberId', this.memberActivityController.getMemberActivity);
        this.router.get(
            '/activity/member/getbycontext/:memberId/:context',
            this.memberActivityController.getMemberActivityByContext
        );

        //Onboarding
        this.router.post('/onboarding/member/add', this.onboardingController.addStep);

        this.app.use('/api', this.router);
    };
}
