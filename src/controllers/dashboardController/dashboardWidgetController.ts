import { DashboardWidget } from '@samudai_xyz/gateway-consumer-types';
import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import { redis } from '../../config/redisConfig';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';

const TTL = 3600; // Replace with your desired TTL value

export class DashBoardWidgetController {
    createWidgets = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const widgets: DashboardWidget = req.body.widgets;
            const result = await axios.post(`${process.env.SERVICE_DASHBOARD}/dashboardwidget/create`, {
                dashboard_widget: widgets,
            });

            // Cache the widgets data
            await redis.setex(`dashboard_widget:${result.data.dashboard_id}`, TTL, JSON.stringify(result));

            new CreateSuccess(res, 'Widgets', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while creating widgets'));
        }
    };

    listWidgetsForDashboard = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const key = `dashboard_widget:${req.params.dashboardId}`;

            // Try to get the widgets from Redis
            const cachedWidgets = await redis.get(key);
            let result = cachedWidgets ? JSON.parse(cachedWidgets) : null;

            if (!result) {
                // If the widgets are not available in Redis, fetch them from the database
                result = await axios.get(
                    `${process.env.SERVICE_DASHBOARD}/dashboardwidget/list/${req.params.dashboardId}`
                );

                // Cache the result in Redis for future requests
                await redis.setex(key, TTL, JSON.stringify(result));
            }

            new FetchSuccess(res, 'Widgets List', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while listing widgets'));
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

            // Update the cache with updated widgets data
            await redis.setex(`dashboard_widget:${dashboardId}`, TTL, JSON.stringify(result));

            new UpdateSuccess(res, 'Widgets', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while updating widgets'));
        }
    };

    deleteWidgets = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(
                `${process.env.SERVICE_DASHBOARD}/dashboardwidget/delete/${req.params.widgetId}`
            );

            // Delete the cache for the specific widget since it's deleted from db
            await redis.del(`dashboard_widget:${req.params.widgetId}`);

            new DeleteSuccess(res, 'Widgets', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while deleting widgets'));
        }
    };

    updateWidgetActive = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.post(`${process.env.SERVICE_DASHBOARD}/dashboardwidget/update/active`, {
                dashboard_widget_id: req.body.dashboard_widget_id,
                active: req.body.active,
            });

            // Update the cache for the specific widget since its active status is updated
            await redis.setex(`dashboard_widget:${req.body.dashboard_widget_id}`, TTL, JSON.stringify(result));

            new UpdateSuccess(res, 'Widgets active status', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while updating widget active status'));
        }
    };
}
