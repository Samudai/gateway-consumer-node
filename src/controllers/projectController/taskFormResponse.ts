import axios from 'axios';
import { Request, Response } from 'express';
import { mapTaskFormResponseToTask } from '../../lib/project';
import {
    AssignResponse,
    Task,
    TaskFormResponse,
    TaskResponse,
    UpdateResponseColumn,
    UpdateResponsePosition,
} from './utils/types';

export class TaskFormResponseController {
    createTaskFormResponse = async (req: Request, res: Response) => {
        try {
            const formResponseTask: TaskFormResponse = req.body.formResponseTask;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/response/create`, {
                response: formResponseTask,
            });
            res.status(201).send({ message: 'Task Form Response Created Successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while creating task form response',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getAllResponseForProject = async (req: Request, res: Response) => {
        try {
            const projectId = req.params.projectId;
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/response/allresponse/${projectId}`);
            let taskFormResponses: TaskResponse[] = [];

            result.data.responses.forEach((response: TaskFormResponse) => {
                taskFormResponses.push(mapTaskFormResponseToTask(response));
            });

            res.status(200).send({ message: 'All Response for Project', data: taskFormResponses });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while getting all response for project',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getTaskFormResponse = async (req: Request, res: Response) => {
        try {
            const responseId = req.params.responseId;
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/response/${responseId}`);
            let taskFormResponse: Task = mapTaskFormResponseToTask(result.data);
            console.log(taskFormResponse);
            res.status(200).send({ message: 'Task Form Response', data: taskFormResponse });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while getting task form response',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    deleteTaskFormResponse = async (req: Request, res: Response) => {
        try {
            const responseId = req.params.responseId;
            const result = await axios.delete(`${process.env.SERVICE_PROJECT}/response/${responseId}`);
            res.status(200).send({ message: 'Task Form Response Deleted Successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while deleting task form response',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateTaskFormResponseColumn = async (req: Request, res: Response) => {
        try {
            const response_id = req.body.response_id;
            const col = req.body.col;
            const updated_by = req.body.updated_by;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/response/update/column`, {
                response_id,
                col,
                updated_by,
            });
            res.status(200).send({ message: 'Task Form Response Column Updated Successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while updating task form response column',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateTaskFormResponseColumnBulk = async (req: Request, res: Response) => {
        try {
            const taskFormResponses: UpdateResponseColumn[] = req.body.taskFormResponses;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/response/update/columnbulk`, {
                responses: taskFormResponses,
            });
            res.status(200).send({ message: 'Task Form Response Column Updated Successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while updating task form response column',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateAssignee = async (req: Request, res: Response) => {
        try {
            const assignee: AssignResponse = req.body.assignee;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/response/update/assignee`, {
                assignee,
            });
            res.status(200).send({ message: 'Task Form Response Assignee Updated Successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while updating task form response assignee',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateTaskFormResponsePosition = async (req: Request, res: Response) => {
        try {
            const updatedPosition: UpdateResponsePosition = req.body.taskResponsePosition;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/response/update/position`, {
                project_id: updatedPosition.project_id,
                response_id: updatedPosition.response_id,
                position: updatedPosition.position,
                updated_by: updatedPosition.updated_by,
            });
            res.status(200).send({ message: 'Task Form Response Position Updated Successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while updating task form response position',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateTaskFormResponseDiscussion = async (req: Request, res: Response) => {
        try {
            const discussion_id = req.body.discussion_id;
            const response_id = req.body.response_id;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/response/update/discussion`, {
                discussion_id,
                response_id,
            });
            res.status(200).send({ message: 'Task Form Response Discussion Updated Successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while updating task form response discussion',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getTaskFormResponsebyFormResponseId = async (req: Request, res: Response) => {
        try {
            const form_response_id = req.params.formResponseId;
            const result = await axios.get(
                `${process.env.SERVICE_PROJECT}/response/byformresponse/${form_response_id}`
            );
            res.status(200).send({ message: 'Task Form Response', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while getting task form response',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
