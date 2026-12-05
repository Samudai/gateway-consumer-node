import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import { SubTask } from './utils/types';

export class SubTaskController {
    /**
     * POST /api/subtask/create
     * @summary createSubtask
     * @tags subtask
     * @security BasicAuth
     * @param {SubTask} request.body.required - SubTask type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createSubtask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const subtask: SubTask = req.body.subtask;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/subtask/create`, {
                subtask: subtask,
            });

            res.status(201).send({ message: 'Subtask Created Successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Error while creating subtask', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    /**
     * POST /api/subtask/update
     * @summary updateSubtask
     * @tags subtask
     * @security BasicAuth
     * @param {SubTask} request.body.required - SubTask type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateSubtask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const subtask: SubTask = req.body.subtask;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/subtask/update`, {
                subtask: subtask,
            });

            res.status(201).send({ message: 'Subtask Updated Successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Error while updating subtask', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    /**
     * GET /api/subtask/allsubtask/{taskId}
     * @summary getAllSubtasks
     * @tags subtask
     * @security BasicAuth
     * @param {string} taskId.path.required - Enter a taskId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getAllSubtasks = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/subtask/allsubtask/${req.params.taskId}`);

            res.status(201).send({ message: 'Subtasks fetched successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Error while fetching subtasks', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    /**
     * GET /api/subtask/{subtaskId}
     * @summary getSubtask
     * @tags subtask
     * @security BasicAuth
     * @param {string} subtaskId.path.required - Enter a subtaskId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getSubtask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/subtask/${req.params.subtaskId}`);

            res.status(201).send({ message: 'Subtask fetched successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Error while fetching subtask', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    /**
     * DELETE /api/subtask/{subtaskId}
     * @summary deleteSubtask
     * @tags subtask
     * @security BasicAuth
     * @param {string} subtaskId.path.required - Enter a subtaskId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteSubtask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_PROJECT}/subtask/${req.params.subtaskId}`);

            res.status(201).send({ message: 'Subtask deleted successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Error while deleting subtask', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    /**
     * A type
     * @typedef {object} upSubT
     * @property {string} subtaskId.required - The subtaskId
     * @property {boolean} completed.required - The completed
     */

    /**
     * POST /api/subtask/update/status
     * @summary updateSubtaskStatus
     * @tags subtask
     * @security BasicAuth
     * @param {upSubT} request.body.required - upSubT type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateSubtaskStatus = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const subtask_id: string = req.body.subtaskId;
            const completed: boolean = req.body.completed;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/subtask/update/status`, {
                subtask_id: subtask_id,
                completed: completed,
            });

            res.status(201).send({ message: 'Subtask status updated successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Error while updating subtask status', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
