import { Response, Request } from 'express';
import axios from 'axios';
import { Activity } from './utils/types';

export class ProjectActivityController {
    createActivity = async (req: Request, res: Response) => {
        try {
            const activity: Activity = req.body.activity;
            const projectId = req.body.project_id;
            const result = await axios.post(`${process.env.SERVICE_ACTIVITY}/activity/project/add`, {
                activity: activity,
                project_id: projectId,
            });
            res.status(201).send({ message: 'Activity created successfully', data: result.data.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while adding Project Activity',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getProjectActivity = async (req: Request, res: Response) => {
        try {
            const projectId = req.params.projectId;
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/activity/project/get/${projectId}`);
            res.status(200).send({ message: 'Activity fetched successfully', data: result.data.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while fetching Project Activity',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getProjectActivityByAccess = async (req: Request, res: Response) => {
        try {
            const projectId = req.params.projectId;
            const access = req.params.access;
            const result = await axios.get(
                `${process.env.SERVICE_ACTIVITY}/activity/project/getbyaccess/${projectId}/${access}`
            );
            res.status(200).send({ message: 'Activity fetched successfully', data: result.data.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while fetching Project Activity',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getProjectActivityByVisibility = async (req: Request, res: Response) => {
        try {
            const projectId = req.params.projectId;
            const visibility = req.params.visibility;
            const result = await axios.get(
                `${process.env.SERVICE_ACTIVITY}/activity/project/getbyvisibility/${projectId}/${visibility}`
            );
            res.status(200).send({ message: 'Activity fetched successfully', data: result.data.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while fetching Project Activity',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
