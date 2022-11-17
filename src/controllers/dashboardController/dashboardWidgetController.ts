import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../helper/SuccessHandler';
import { DashboardWidget } from './utils/types';

export class DashBoardWidgetController {
    createWidgets = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const widgets: DashboardWidget = req.body.widgets;
            const result = await axios.post(`${process.env.SERVICE_DASHBOARD}/dashboardwidget/create`, {
                dashboard_widget: widgets,
            });
            next(new CreateSuccess(result, 'WIDGETS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating widgets'));
        }
    };

    listWidgetsForDashboard = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(
                `${process.env.SERVICE_DASHBOARD}/dashboardwidget/list/${req.params.dashboardId}`
            );
            next(new FetchSuccess(result, 'WIDGETS LIST'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while listing widgets'));
        }
    };

    updateWidgets = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dashboardId: string = req.body.dashboardId;
            const widgets: DashboardWidget[] = req.body.widgets;
            const result = await axios.post(`${process.env.SERVICE_DASHBOARD}/dashboardwidget/update`, {
                dashboard_id: dashboardId,
                dashboard_widgets: widgets,
            });
            next(new UpdateSuccess(result, 'WIDGETS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating widgets'));
        }
    };

    deleteWidgets = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(
                `${process.env.SERVICE_DASHBOARD}/dashboardwidget/delete/${req.params.widgetId}`
            );
            next(new DeleteSuccess(result, 'WIDGETS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting widgets'));
        }
    };

    updateWidgetActive = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.post(`${process.env.SERVICE_DASHBOARD}/dashboardwidget/update/active`, {
                dashboard_widget_id: req.body.dashboard_widget_id,
                active: req.body.active,
            });
            next(new UpdateSuccess(result, 'WIDGET ACTIVE STATUS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating widget active status'));
        }
    };
}
