import axios from "axios";
import { Request, Response } from "express";
import { Dashboard } from "../../utils/types";



export class DashBoardController {


    createDashboard = async (req: Request, res: Response) => {
        try {
            const dashboard: Dashboard = req.body.dashboard;
            console.log('dashboard', dashboard);
            const result = await axios.post(`${process.env.SERVICE_DASHBOARD}/dashboard/create`, {
                dashboard: dashboard,
            });
            res.status(201).send({ message: 'Dashboard created successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while creating a dashboard', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    
     }

    listDashboardForDAO = async (req: Request, res: Response) => { 
        try {
            const result = await axios.get(`${process.env.SERVICE_DASHBOARD}/dashboard/list/${req.params.daoId}`);
            res.status(200).send({ message: 'Dashboard list successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while listing dashboards', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    }

    updateDashboard = async (req: Request, res: Response) => {
        try {
            const dashboard: Dashboard = req.body.dashboard;
            const result = await axios.put(`${process.env.SERVICE_DASHBOARD}/dashboard/update`, {
                dashboard: dashboard,
            });
            res.status(200).send({ message: 'Dashboard updated successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating a dashboard', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
     }

    deleteDashboard = async (req: Request, res: Response) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_DASHBOARD}/dashboard/delete/${req.params.dashboardId}`);
            res.status(200).send({ message: 'Dashboard deleted successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while deleting a dashboard', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
     }
}