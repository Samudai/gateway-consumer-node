import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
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
    /**
     * POST /api/taskformresponse/create
     * @summary createTaskFormResponse
     * @tags taskform
     * @security BasicAuth
     * @param {TaskFormResponse} request.body.required - TaskFormResponse type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createTaskFormResponse = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const formResponseTask: TaskFormResponse = req.body.formResponseTask;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/response/create`, {
                response: formResponseTask,
            });
            return new CreateSuccess(res, 'TASK FORM RESPONSE', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating task form response'));
        }
    };

    /**
     * GET /api/taskformresponse/get/project/{projectId}
     * @summary getAllResponseForProject
     * @tags taskform
     * @security BasicAuth
     * @param {string} projectId.path.required - Enter a projectId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getAllResponseForProject = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const projectId = req.params.projectId;
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/response/allresponse/${projectId}`);
            let taskFormResponses: TaskResponse[] = [];

            result.data.responses.forEach((response: TaskFormResponse) => {
                taskFormResponses.push(mapTaskFormResponseToTask(response));
            });
            return new FetchSuccess(res, 'ALL RESPONSE for PROJECT', taskFormResponses);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while getting all response for project'));
        }
    };

    /**
     * GET /api/taskformresponse/get/{responseId}
     * @summary getTaskFormResponse
     * @tags taskform
     * @security BasicAuth
     * @param {string} responseId.path.required - Enter a responseId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getTaskFormResponse = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const responseId = req.params.responseId;
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/response/${responseId}`);
            let taskFormResponse: Task = mapTaskFormResponseToTask(result.data);
            console.log(taskFormResponse);
            return new FetchSuccess(res, 'TASK FORM RESPONSE', taskFormResponse);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while getting task form response'));
        }
    };

    deleteTaskFormResponse = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const responseId = req.params.responseId;
            const result = await axios.delete(`${process.env.SERVICE_PROJECT}/response/${responseId}`);
            return new DeleteSuccess(res, 'TASK FORM RESPONSE', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting task form response'));
        }
    };

    /**
     * A type
     * @typedef {object} upTFCol
     * @property {string} response_id.required - The response_id
     * @property {string} col.required - The col
     * @property {string} updated_by.required - The updated_by
     */

    /**
     * POST /api/taskformresponse/update/column
     * @summary updateTaskFormResponseColumn
     * @tags taskform
     * @security BasicAuth
     * @param {upTFCol} request.body.required - upTFCol type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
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
            return new UpdateSuccess(res, 'TASK FORM RESPONSE COLUMN', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating task form response column'));
        }
    };

    /**
     * POST /api/taskformresponse/update/column/bulk
     * @summary updateTaskFormResponseColumnBulk
     * @tags taskform
     * @security BasicAuth
     * @param {Array<UpdateResponseColumn>} request.body.required - UpdateResponseColumn type array
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateTaskFormResponseColumnBulk = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const taskFormResponses: UpdateResponseColumn[] = req.body.taskFormResponses;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/response/update/columnbulk`, {
                responses: taskFormResponses,
            });
            return new UpdateSuccess(res, 'TASK FORM RESPONSE COLUMN', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating task form response column'));
        }
    };

    updateAssignee = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const assignee: AssignResponse = req.body.assignee;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/response/update/assignee`, {
                assignee,
            });
            return new UpdateSuccess(res, 'TASK FORM RESPONSE ASSIGNEE', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating task form response assignee'));
        }
    };

    /**
     * POST /api/taskformresponse/update/position
     * @summary updateTaskFormResponsePosition
     * @tags taskform
     * @security BasicAuth
     * @param {UpdateResponsePosition} request.body.required - UpdateResponsePosition type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateTaskFormResponsePosition = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const updatedPosition: UpdateResponsePosition = req.body.taskResponsePosition;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/response/update/position`, {
                project_id: updatedPosition.project_id,
                response_id: updatedPosition.response_id,
                position: updatedPosition.position,
                updated_by: updatedPosition.updated_by,
            });
            return new UpdateSuccess(res, 'TASK FORM RESPONSE POSITION', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating task form response position'));
        }
    };

    /**
     * A type
     * @typedef {object} upTFRep
     * @property {string} discussion_id.required - The discussion_id
     * @property {string} response_id.required - The response_id
     */

    /**
     * POST /api/taskformresponse/update/discussion
     * @summary updateTaskFormResponseColumn
     * @tags taskform
     * @security BasicAuth
     * @param {upTFRep} request.body.required - upTFRep type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateTaskFormResponseDiscussion = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const discussion_id = req.body.discussion_id;
            const response_id = req.body.response_id;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/response/update/discussion`, {
                discussion_id,
                response_id,
            });
            return new UpdateSuccess(res, 'TASK FORM RESPONSE DISCUSSION', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating task form response discussion'));
        }
    };

    /**
     * GET /api/taskformresponse/byformresponse/{formResponseId}
     * @summary getTaskFormResponsebyFormResponseId
     * @tags taskform
     * @security BasicAuth
     * @param {string} formResponseId.path.required - Enter a formResponseId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getTaskFormResponsebyFormResponseId = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const form_response_id = req.params.formResponseId;
            const result = await axios.get(
                `${process.env.SERVICE_PROJECT}/response/byformresponse/${form_response_id}`
            );
            return new FetchSuccess(res, 'Task Form Response', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while getting task form response'));
        }
    };
}
