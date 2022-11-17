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
            next(new CreateSuccess({ dashboard: dashboardResponse }, 'DASHBOARD'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a dashboard'));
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
                next(new FetchSuccess({ dashboards: dashboardList }, 'DASHBOARD LIST'));
            }
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while listing dashboards'));
        }
    };

    updateDashboard = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dashboard: Dashboard = req.body.dashboard;
            const result = await axios.put(`${process.env.SERVICE_DASHBOARD}/dashboard/update`, {
                dashboard: dashboard,
            });
            next(new UpdateSuccess(result, 'DASHBOARD'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating a dashboard'));
        }
    };

    deleteDashboard = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(
                `${process.env.SERVICE_DASHBOARD}/dashboard/delete/${req.params.dashboardId}`
            );
            next(new DeleteSuccess(result, 'DASHBOARD'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting a dashboard'));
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
            next(new UpdateSuccess(result, 'DASHBOARD'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating dashboard visibility'));
        }
    };
}
