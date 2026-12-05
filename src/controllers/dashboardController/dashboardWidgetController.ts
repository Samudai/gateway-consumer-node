import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { DashboardWidget } from './utils/types';

export class DashBoardWidgetController {
    /**
     * POST /api/dashboard/widget/create
     * @summary createWidgets
     * @tags dashboard
     * @security BasicAuth
     * @param {DashboardWidget} request.body.required - DashboardWidget type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */

    // This function is not in use by frontend
    createWidgets = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const widgets: DashboardWidget = req.body.widgets;
            const result = await axios.post(`${process.env.SERVICE_DASHBOARD}/dashboardwidget/create`, {
                dashboard_widget: widgets,
            });
            return new CreateSuccess(res, 'Widgets', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating widgets'));
        }
    };

    /**
     * GET /api/dashboard/widget/list/{dashboardId}
     * @summary listWidgetsForDashboard
     * @tags dashboard
     * @security BasicAuth
     * @param {string} dashboardId.path - Enter a dashboardId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    listWidgetsForDashboard = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(
                `${process.env.SERVICE_DASHBOARD}/dashboardwidget/list/${req.params.dashboardId}`
            );
            return new FetchSuccess(res, 'Widgets List', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while listing widgets'));
        }
    };

    /**
     * A type
     * @typedef {object} updateWid
     * @property {string} dashboardId.required - The dashboardId
     * @property {Array<DashboardWidget>} widgets.required - The DashboardWidget array
     */

    /**
     * POST /api/dashboard/widget/update
     * @summary updateWidgets
     * @tags dashboard
     * @security BasicAuth
     * @param {updateWid} request.body.required - updateWid type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateWidgets = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dashboardId: string = req.body.dashboardId;
            const widgets: DashboardWidget[] = req.body.widgets;
            const result = await axios.post(`${process.env.SERVICE_DASHBOARD}/dashboardwidget/update`, {
                dashboard_id: dashboardId,
                dashboard_widgets: widgets,
            });
            return new UpdateSuccess(res, 'Widgets', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating widgets'));
        }
    };

    /**
     * GET /api/dashboard/widget/delete/{widgetId}
     * @summary deleteWidgets
     * @tags dashboard
     * @security BasicAuth
     * @param {string} widgetId.path - Enter a widgetId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteWidgets = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(
                `${process.env.SERVICE_DASHBOARD}/dashboardwidget/delete/${req.params.widgetId}`
            );
            return new DeleteSuccess(res, 'Widgets', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting widgets'));
        }
    };

    /**
     * A type
     * @typedef {object} updateWidAc
     * @property {string} dashboard_widget_id.required - The dashboard_widget_id
     * @property {string} widgets.active - The active
     */

    /**
     * POST /api/dashboard/widget/update/active
     * @summary updateWidgetActive
     * @tags dashboard
     * @security BasicAuth
     * @param {updateWidAc} request.body.required - updateWidAc type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateWidgetActive = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.post(`${process.env.SERVICE_DASHBOARD}/dashboardwidget/update/active`, {
                dashboard_widget_id: req.body.dashboard_widget_id,
                active: req.body.active,
            });
            return new UpdateSuccess(res, 'Widgets active status', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating widget active status'));
        }
    };
}
