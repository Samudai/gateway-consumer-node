import express, { Express, Router } from 'express';
import { DashBoardController } from '../../controllers/dashboardController/dashboard';
import { DashBoardWidgetController } from '../../controllers/dashboardController/dashboardWidgetController';
import { dashbhoardViewAccess, manageDaoAccess, viewAccess } from '../../middlewares/DAORoleAuth';
// import { requireAuth } from '../../middlewares/requireAuth';
// import { verifyAuth } from '../../middlewares/verifyAuth';
// import {requireVerifyAuth} from '../../helper/injectionHelper'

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
            this.dashboardController.createDashboard
        );
        this.dashboardRouter.post(
            '/update',
            manageDaoAccess,
            this.dashboardController.updateDashboard
        );
        this.dashboardRouter.get(
            '/list/:daoId',
            dashbhoardViewAccess,
            this.dashboardController.listDashboardForDAO
        );
        this.dashboardRouter.delete(
            '/delete/:dashboardId',
            manageDaoAccess,
            this.dashboardController.deleteDashboard
        );
        this.dashboardRouter.post(
            '/update/visibility',
            manageDaoAccess,
            this.dashboardController.updateDashboardVisibility
        );

        //Widgets

        this.dashboardRouter.post(
            '/widget/create',
            manageDaoAccess,
            this.dashboardWidgetController.createWidgets
        );
        this.dashboardRouter.post(
            '/widget/update',
            manageDaoAccess,
            this.dashboardWidgetController.updateWidgets
        );
        this.dashboardRouter.get(
            '/widget/list/:dashboardId',
            viewAccess,
            this.dashboardWidgetController.listWidgetsForDashboard
        );
        this.dashboardRouter.delete(
            '/widget/delete/:widgetId',
            manageDaoAccess,
            this.dashboardWidgetController.deleteWidgets
        );
        this.dashboardRouter.post(
            '/widget/update/active',
            manageDaoAccess,
            this.dashboardWidgetController.updateWidgetActive
        );

        this.app.use('/api/dashboard', this.dashboardRouter);
    };
}
