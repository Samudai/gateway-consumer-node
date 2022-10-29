import express, { Express, Router } from 'express';
import { DashBoardController } from '../../controllers/dashboardController/dashboard';
import { DashBoardWidgetController } from '../../controllers/dashboardController/dashboardWidgetController';
import { dashbhoardViewAccess, manageDaoAccess, viewAccess } from '../../middlewares/DAORoleAuth';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';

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
        this.dashboardRouter.post(
            '/create',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.dashboardController.createDashboard
        );
        this.dashboardRouter.post(
            '/update',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.dashboardController.updateDashboard
        );
        this.dashboardRouter.get(
            '/list/:daoId',
            dashbhoardViewAccess,
            requireAuth,
            verifyAuth,
            this.dashboardController.listDashboardForDAO
        );
        this.dashboardRouter.delete(
            '/delete/:dashboardId',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.dashboardController.deleteDashboard
        );
        this.dashboardRouter.post(
            '/update/visibility',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.dashboardController.updateDashboardVisibility
        );

        //Widgets

        this.dashboardRouter.post(
            '/widget/create',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.dashboardWidgetController.createWidgets
        );
        this.dashboardRouter.post(
            '/widget/update',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.dashboardWidgetController.updateWidgets
        );
        this.dashboardRouter.get(
            '/widget/list/:dashboardId',
            // viewAccess,
            // requireAuth,
            // verifyAuth,
            this.dashboardWidgetController.listWidgetsForDashboard
        );
        this.dashboardRouter.delete(
            '/widget/delete/:widgetId',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.dashboardWidgetController.deleteWidgets
        );
        this.dashboardRouter.post(
            '/widget/update/active',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.dashboardWidgetController.updateWidgetActive
        );

        this.app.use('/api/dashboard', this.dashboardRouter);
    };
}
