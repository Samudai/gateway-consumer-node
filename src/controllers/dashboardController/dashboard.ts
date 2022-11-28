import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../helper/SuccessHandler';
import { Dashboard, DashboardResponse } from './utils/types';

export class DashBoardController {
    createDashboard = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dashboard: Dashboard = req.body.dashboard;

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
            new CreateSuccess(res, 'DASHBOARD', { dashboard: dashboardResponse });
        } catch (err: any) {
            next(new ErrorException(err, 'Error while creating a dashboard'));
        }
    };

    listDashboardForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_DASHBOARD}/dashboard/list/${req.params.daoId}`);
            if (res.locals.default) {
                return res.status(200).send({ message: 'Dashboard list successfully', data: result.data });
            } else {
                const dashboardList = result.data.dashboards.filter((dashboard: any) => {
                    return dashboard.default === true && dashboard.visibility === 'public';
                });
                new FetchSuccess(res, 'DASHBOARD LIST', { dashboards: dashboardList });
            }
        } catch (err: any) {
            next(new ErrorException(err, 'Error while listing dashboards'));
        }
    };

    updateDashboard = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dashboard: Dashboard = req.body.dashboard;
            const result = await axios.put(`${process.env.SERVICE_DASHBOARD}/dashboard/update`, {
                dashboard: dashboard,
            });
            new UpdateSuccess(res, 'DASHBOARD', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while updating a dashboard'));
        }
    };

    deleteDashboard = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(
                `${process.env.SERVICE_DASHBOARD}/dashboard/delete/${req.params.dashboardId}`
            );
            new DeleteSuccess(res, 'DASHBOARD', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while deleting a dashboard'));
        }
    };

    updateDashboardVisibility = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dashboard_id = req.params.dashboardId;
            const visibility = req.body.visibility;
            const result = await axios.post(`${process.env.SERVICE_DASHBOARD}/dashboard/update/visibility`, {
                dashboard_id: dashboard_id,
                visibility: visibility,
            });
            new UpdateSuccess(res, 'DASHBOARD', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while updating dashboard visibility'));
        }
    };
}
