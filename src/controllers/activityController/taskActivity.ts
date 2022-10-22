import { Request, Response } from 'express';
import axios from 'axios';
import { Activity } from './utils/types';

export class TaskActivityController {
    createActivity = async (req: Request, res: Response) => {
        try {
            const activity: Activity = req.body.activity;
            const taskId = req.body.task_id;
            const projectId = req.body.project_id;
            const result = await axios.post(`${process.env.SERVICE_ACTIVITY}/activity/task/add`, {
                activity: activity,
                task_id: taskId,
                project_id: projectId,
            });
            res.status(201).send({ message: 'Activity created successfully', data: result.data.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while adding Task Activity',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getTaskActivity = async (req: Request, res: Response) => {
        try {
            const taskId = req.params.taskId;
            const projectId = req.params.projectId;
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/activity/task/get/${projectId}/${taskId}`);
            res.status(200).send({ message: 'Activity fetched successfully', data: result.data.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while fetching Task Activity',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getTaskActivityByAccess = async (req: Request, res: Response) => {
        try {
            const taskId = req.params.taskId;
            const access = req.params.access;
            const projectId = req.params.projectId;
            const result = await axios.get(
                `${process.env.SERVICE_ACTIVITY}/activity/task/getbyaccess/${projectId}/${taskId}/${access}`
            );
            res.status(200).send({ message: 'Activity fetched successfully', data: result.data.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while fetching Task Activity',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getTaskActivityByVisibility = async (req: Request, res: Response) => {
        try {
            const taskId = req.params.taskId;
            const visibility = req.params.visibility;
            const projectId = req.params.projectId;
            const result = await axios.get(
                `${process.env.SERVICE_ACTIVITY}/activity/task/getbyvisibility/${projectId}/${taskId}/${visibility}`
            );
            res.status(200).send({ message: 'Activity fetched successfully', data: result.data.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while fetching Task Activity',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
