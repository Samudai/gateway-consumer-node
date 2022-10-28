import { Request, Response } from 'express';
import axios from 'axios';

export class UpdateController {
    updateColumn = async (req: Request, res: Response) => {
        try {
            const task = req.body.task ? req.body.task : null;
            const taskFormResponse = req.body.taskFormResponse ? req.body.taskFormResponse : null;

            if (task) {
                const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/column`, {
                    task_id: task.task_id,
                    col: task.col,
                    updated_by: task.updated_by,
                });

                return res.status(201).send({ message: 'Task Status Updated Successfully', data: result.data });
            } else if (taskFormResponse) {
                const result = await axios.patch(`${process.env.SERVICE_PROJECT}/response/update/column`, {
                    response_id: taskFormResponse.response_id,
                    col: taskFormResponse.col,
                    updated_by: taskFormResponse.updated_by,
                });
                return res.status(201).send({ message: 'Comment Status Updated Successfully', data: result.data });
            } else {
                return res.status(400).send({ message: 'Invalid Type' });
            }
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating task status', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updatePosition = async (req: Request, res: Response) => {
        try {
            const task = req.body.task ? req.body.task : null;
            const taskFormResponse = req.body.taskFormResponse ? req.body.taskFormResponse : null;

            if (task) {
                const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/position`, {
                    task_id: task.task_id,
                    position: task.position,
                    updated_by: task.updated_by,
                    project_id: task.project_id,
                });

                return res.status(201).send({ message: 'Task Position Updated Successfully', data: result.data });
            } else if (taskFormResponse) {
                const updatedPosition = {
                    response_id: taskFormResponse.response_id,
                    position: taskFormResponse.position,
                    updated_by: taskFormResponse.updated_by,
                    project_id: taskFormResponse.project_id,
                };
                const result = await axios.patch(`${process.env.SERVICE_PROJECT}/response/update/position`, {
                    updatedPosition,
                });
                return res
                    .status(200)
                    .send({ message: 'Task Form Response Position Updated Successfully', data: result.data });
            } else {
                return res.status(400).send({ message: 'Invalid Type' });
            }
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating task position', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateColumnBulk = async (req: Request, res: Response) => {
        try {
            const tasks = req.body.tasks ? req.body.tasks : null;
            const taskFormResponses = req.body.taskFormResponses ? req.body.taskFormResponses : null;

            if (tasks) {
                const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/columnbulk`, {
                    tasks: tasks,
                });

                return res.status(201).send({ message: 'Task Status Updated Successfully', data: result.data });
            } else if (taskFormResponses) {
                const result = await axios.patch(`${process.env.SERVICE_PROJECT}/response/update/columnbulk`, {
                    responses: taskFormResponses,
                });
                return res
                    .status(200)
                    .send({ message: 'Task Form Response Column Updated Successfully', data: result.data });
            } else {
                return res.status(400).send({ message: 'Invalid Type' });
            }
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating task status', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
