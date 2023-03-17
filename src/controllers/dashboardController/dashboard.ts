import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { Dashboard, DashboardName, DashboardResponse, DefaultDashboard } from './utils/types';
export class DashBoardController {
    /**
     * POST /api/dashboard/create
     * @summary createDashboard
     * @tags dashboard
     * @security BasicAuth
     * @param {Dashboard} request.body.required - Dashboard type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createDashboard = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dashboard: Dashboard = req.body.dashboard;
            dashboard.created_at = new Date().toISOString();
            const result = await axios.post(`${process.env.SERVICE_DASHBOARD}/dashboard/create`, {
                dashboard: dashboard,
            });
            let dashboardResponse: DashboardResponse = {
                ...dashboard,
                widgets: [],
                dashboard_id: result.data.dashboard_id,
            };
            dashboardResponse.dashboard_id = result.data.dashboard_id;

            if (result.status === 200) {
                const widgetResult = await axios.get(
                    `${process.env.SERVICE_DASHBOARD}/dashboardwidget/list/${dashboardResponse.dashboard_id}`
                );
                if (widgetResult.data.dashboard_widgets.length > 0) {
                    dashboardResponse.widgets = widgetResult.data.dashboard_widgets;
                } else {
                    dashboardResponse.widgets = [];
                }
            }
            return new CreateSuccess(res, 'Dashboard', { dashboard: dashboardResponse });
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a dashboard'));
        }
    };

    /**
     * GET /api/dashboard/list/{daoId}
     * @summary listDashboardForDAO
     * @tags dashboard
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    listDashboardForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_DASHBOARD}/dashboard/list/${req.params.daoId}`);
            if (res.locals.default) {
                return new FetchSuccess(res, 'Dashboard List', result);
            } else {
                const dashboardList = result.data.dashboards.filter((dashboard: any) => {
                    return dashboard.default === true && dashboard.visibility === 'public';
                });
                return new FetchSuccess(res, 'Dashboard List', { dashboards: dashboardList });
            }
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while listing dashboards'));
        }
    };

    /**
     * POST /api/dashboard/update
     * @summary updateDashboard
     * @tags dashboard
     * @security BasicAuth
     * @param {Dashboard} request.body.required - Dashboard type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateDashboard = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dashboard: Dashboard = req.body.dashboard;
            const result = await axios.put(`${process.env.SERVICE_DASHBOARD}/dashboard/update`, {
                dashboard: dashboard,
            });
            return new UpdateSuccess(res, 'Dashboard', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating a dashboard'));
        }
    };

    /**
     * POST /api/dashboard/update/defaultdashboard
     * @summary updateDefaultDashboard
     * @tags dashboard
     * @security BasicAuth
     * @param {DefaultDashboard} request.body.required - DefaultDashboard type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateDefaultDashboard = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const defaultdashboard: DefaultDashboard = req.body.default_dashboard;
            const result = await axios.post(`${process.env.SERVICE_DASHBOARD}/dashboard/update/defaultdashboard`, {
                default_dashboard: defaultdashboard,
            });
            return new UpdateSuccess(res, 'Dashboard', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating a dashboard'));
        }
    };

    /**
     * GET /api/dashboard/delete/{dashboardId}
     * @summary deleteDashboard
     * @tags dashboard
     * @security BasicAuth
     * @param {string} dashboardId.path - Enter a dashboardId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteDashboard = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(
                `${process.env.SERVICE_DASHBOARD}/dashboard/delete/${req.params.dashboardId}`
            );
            return new DeleteSuccess(res, 'Dashboard', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a dashboard'));
        }
    };

    /**
     * A type
     * @typedef {object} dashVis
     * @property {string} dashboardId.required - The dashboardId
     * @property {string} visibility.required - The visibility enum
     */

    /**
     * POST /api/dashboard/update/visibility
     * @summary updateDashboardVisibility
     * @tags dashboard
     * @security BasicAuth
     * @param {dashVis} request.body.required - dashVis type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateDashboardVisibility = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dashboard_id = req.body.dashboardId;
            const visibility = req.body.visibility;
            const result = await axios.post(`${process.env.SERVICE_DASHBOARD}/dashboard/update/visibility`, {
                dashboard_id: dashboard_id,
                visibility: visibility,
            });
            return new UpdateSuccess(res, 'Dashboard', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating dashboard visibility'));
        }
    };

    /**
     * POST /api/dashboard/update/name
     * @summary updateDashboardName
     * @tags dashboard
     * @security BasicAuth
     * @param {DashboardName} request.body.required - DashboardName type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateDashboardName = async (req: Request, res: Response) => {
        try {
            const dashboard: DashboardName = req.body.dashboard;
            const result = await axios.post(`${process.env.SERVICE_DASHBOARD}/dashboard/update/name`, {
                dashboard_id: dashboard.dashboard_id,
                dashboard_name: dashboard.dashboard_name,
            });
            res.status(200).send({ message: 'Dashboard Name updated successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating a dashboard', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
