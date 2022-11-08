import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../helper/SuccessHandler';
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
    createTaskFormResponse = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const formResponseTask: TaskFormResponse = req.body.formResponseTask;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/response/create`, {
                response: formResponseTask,
            });
            next(new CreateSuccess(result, 'TASK FORM RESPONSE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating task form response'));
        }
    };

    getAllResponseForProject = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const projectId = req.params.projectId;
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/response/allresponse/${projectId}`);
            let taskFormResponses: TaskResponse[] = [];

            result.data.responses.forEach((response: TaskFormResponse) => {
                taskFormResponses.push(mapTaskFormResponseToTask(response));
            });
            next(new FetchSuccess(taskFormResponses, 'ALL RESPONSE for PROJECT'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while getting all response for project'));
        }
    };

    getTaskFormResponse = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const responseId = req.params.responseId;
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/response/${responseId}`);
            let taskFormResponse: Task = mapTaskFormResponseToTask(result.data);
            console.log(taskFormResponse);
            next(new FetchSuccess(taskFormResponse, 'TASK FORM RESPONSE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while getting task form response'));
        }
    };

    deleteTaskFormResponse = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const responseId = req.params.responseId;
            const result = await axios.delete(`${process.env.SERVICE_PROJECT}/response/${responseId}`);
            next(new DeleteSuccess(result.data, 'TASK FORM RESPONSE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting task form response'));
        }
    };

    updateTaskFormResponseColumn = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const response_id = req.body.response_id;
            const col = req.body.col;
            const updated_by = req.body.updated_by;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/response/update/column`, {
                response_id,
                col,
                updated_by,
            });
            next(new UpdateSuccess(result, 'TASK FORM RESPONSE COLUMN'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating task form response column'));
        }
    };

    updateTaskFormResponseColumnBulk = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const taskFormResponses: UpdateResponseColumn[] = req.body.taskFormResponses;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/response/update/columnbulk`, {
                responses: taskFormResponses,
            });
            next(new UpdateSuccess(result, 'TASK FORM RESPONSE COLUMN'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating task form response column'));
        }
    };

    updateAssignee = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const assignee: AssignResponse = req.body.assignee;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/response/update/assignee`, {
                assignee,
            });
            next(new UpdateSuccess(result, 'TASK FORM RESPONSE ASSIGNEE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating task form response assignee'));
        }
    };

    updateTaskFormResponsePosition = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const updatedPosition: UpdateResponsePosition = req.body.taskResponsePosition;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/response/update/position`, {
                project_id: updatedPosition.project_id,
                response_id: updatedPosition.response_id,
                position: updatedPosition.position,
                updated_by: updatedPosition.updated_by,
            });
            next(new UpdateSuccess(result, 'TASK FORM RESPONSE POSITION'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating task form response position'));
        }
    };

    updateTaskFormResponseDiscussion = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const discussion_id = req.body.discussion_id;
            const response_id = req.body.response_id;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/response/update/discussion`, {
                discussion_id,
                response_id,
            });
            next(new UpdateSuccess(result, 'TASK FORM RESPONSE DISCUSSION'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating task form response discussion'));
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
