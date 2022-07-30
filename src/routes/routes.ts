import { Express } from 'express';
import { NotFoundError } from '../errors/notFoundError';
import { errorHandler } from '../middlewares/errorHandler';
import { AccessRouter } from './accessManagement/accessRouter';
import { DAORouter } from './dao/daoRouter';
import { DashboardRouter } from './dashboard/dashboardRouter';
import { JobsRouter } from './jobs-service/jobsRouter';
import { MemberRouter } from './member/memberRouter';
import { PaymentRouter } from './payments/paymentRouter';
import { ProjectManagementRouter } from './projectManagement/projectManagementRouter';

export class Routes {
  app: Express;
  daoRouter: DAORouter;
  memberRouter: MemberRouter;
  accessRouter: AccessRouter;
  projectManagementRouter: ProjectManagementRouter;
  jobsRouter: JobsRouter;
  dashboardRouter: DashboardRouter;
  paymentRouter: PaymentRouter;

  constructor(app: Express) {
    this.app = app;
    this.daoRouter = new DAORouter(this.app);
    this.memberRouter = new MemberRouter(this.app);
    this.accessRouter = new AccessRouter(this.app);
    this.projectManagementRouter = new ProjectManagementRouter(this.app);
    this.jobsRouter = new JobsRouter(this.app);
    this.dashboardRouter = new DashboardRouter(this.app);
    this.paymentRouter = new PaymentRouter(this.app);
  }

  routesConfig = () => {
    this.daoRouter.daoRouter();
    this.memberRouter.memberRouter();
    this.accessRouter.accessRouter();
    this.projectManagementRouter.projectManagementRouter();
    this.jobsRouter.jobsRouter();
    this.dashboardRouter.dashboardrouter();
    this.paymentRouter.paymentRouter();

    this.app.get('/health', (req, res) => {
      res.send('Gateway Consumer Node is running!');
    });

    this.app.get('*', (req, res) => {
      throw new NotFoundError();
    });

    this.app.use(errorHandler);
  };
}
