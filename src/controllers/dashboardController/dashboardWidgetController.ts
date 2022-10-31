import axios from 'axios';
import { Request, Response } from 'express';
import { DashboardWidget } from './utils/types';

export class DashBoardWidgetController {
    createWidgets = async (req: Request, res: Response) => {
        try {
            const widgets: DashboardWidget = req.body.widgets;
            const result = await axios.post(`${process.env.SERVICE_DASHBOARD}/dashboardwidget/create`, {
                dashboard_widget: widgets,
            });
            res.status(201).send({ message: 'Widgets created successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while creating widgets', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    listWidgetsForDashboard = async (req: Request, res: Response) => {
        try {
            const result = await axios.get(
                `${process.env.SERVICE_DASHBOARD}/dashboardwidget/list/${req.params.dashboardId}`
            );
            res.status(200).send({ message: 'Widgets list successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while listing widgets', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateWidgets = async (req: Request, res: Response) => {
        try {
            const dashboardId: string = req.body.dashboardId;
            const widgets: DashboardWidget[] = req.body.widgets;
            const result = await axios.post(`${process.env.SERVICE_DASHBOARD}/dashboardwidget/update`, {
                dashboard_id: dashboardId,
                dashboard_widgets: widgets,
            });
            res.status(200).send({ message: 'Widgets updated successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating widgets', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    deleteWidgets = async (req: Request, res: Response) => {
        try {
            const result = await axios.delete(
                `${process.env.SERVICE_DASHBOARD}/dashboardwidget/delete/${req.params.widgetId}`
            );
            res.status(200).send({ message: 'Widgets deleted successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while deleting widgets', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateWidgetActive = async (req: Request, res: Response) => {
        try {
            const result = await axios.post(`${process.env.SERVICE_DASHBOARD}/dashboardwidget/update/active`, {
                dashboard_widget_id: req.body.dashboard_widget_id,
                active: req.body.active,
            });
            res.status(200).send({ message: 'Widget active status updated successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while updating widget active status',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
