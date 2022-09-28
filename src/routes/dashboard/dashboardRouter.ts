import express, { Express, Router } from 'express';
import { verifyAuth } from '../../middlewares/verifyAuth';
import { requireAuth } from '../../middlewares/requireAuth';
import { adminRoleAuth, memberRoleAuth } from '../../middlewares/roleAuth';
import { DashBoardController } from '../../controllers/dashboardController/dashboard';
import { DashBoardWidgetController } from '../../controllers/dashboardController/dashboardWidgetController';

export class DashboardRouter {
    app: Express;
    private dashboardRouter: Router;
    private dashboardController: DashBoardController;

    private dashboardWidgetController: DashBoardWidgetController;

    constructor(app: Express) {
        this.app = app;
        this.dashboardRouter = express.Router();
        this.dashboardController = new DashBoardController();
        this.dashboardWidgetController = new DashBoardWidgetController();
    }

    dashboardrouter = () => {
        //dashboard
        this.dashboardRouter.post('/create', this.dashboardController.createDashboard);
        this.dashboardRouter.post('/update', this.dashboardController.updateDashboard);
        this.dashboardRouter.get('/list/:daoId', this.dashboardController.listDashboardForDAO);
        this.dashboardRouter.delete('/delete/:dashboardId', this.dashboardController.deleteDashboard);
        this.dashboardRouter.post('/update/visibility', this.dashboardController.updateDashboardVisibility);

        this.dashboardRouter.post('/widget/create', this.dashboardWidgetController.createWidgets);
        this.dashboardRouter.post('/widget/update', this.dashboardWidgetController.updateWidgets);
        this.dashboardRouter.get('/widget/list/:dashboardId', this.dashboardWidgetController.listWidgetsForDashboard);
        this.dashboardRouter.delete('/widget/delete/:widgetId', this.dashboardWidgetController.deleteWidgets);
        this.dashboardRouter.post('/widget/update/active', this.dashboardWidgetController.updateWidgetActive);

        this.app.use('/api/dashboard', this.dashboardRouter);
    };
}
