import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import { SubTask, Payout } from './utils/types';
import { UpdateSuccess } from '../../lib/helper/Responsehandler';
import ErrorException from '../../errors/exceptionHandlerHelper';

export class SubTaskController {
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

    updateSubtask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const subtask: SubTask = req.body.subtask;

            subtask.payoutids = [];
            // if(payout exists)
            // loop
            //     check for provider if exists
            //         create payout -> uuid[] ->
            if (subtask.payout) {
                // task.payout.forEach(async (payouts) => {
                //     const result = await axios.get(`${process.env.SERVICE_DAO}/provider/exists/${payouts.provider_id}`);
                //     if (result.data.exists) {
                const resp = await axios.post(`${process.env.SERVICE_PROJECT}/payout/create`, {
                    payout: subtask.payout,
                });
                subtask.payoutids.push(resp.data.payout_id);
                //     }
                // });
            }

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

    updateSubTaskColumnBulk = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const subtasks = req.body.subtasks;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/subtask/update/columnbulk`, {
                subtasks: subtasks,
            });
            new UpdateSuccess(res, 'SubTask ColumnBulk', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while updating subtask columnbulk'));
        }
    };

    getAllSubtasks = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/subtask/allsubtask/${req.params.projectId}`);
            result.data.subtasks.payout?.forEach(async (payouts: Payout) => {
                const result = await axios.get(`${process.env.SERVICE_DAO}/provider/exists/${payouts.provider_id}`);
                if (result.data.exists) {
                    payouts.provider_exists = true;
                } else {
                    payouts.provider_exists = false;
                }
            });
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

    getSubtask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/subtask/${req.params.subtaskId}`);
            result.data.subtask.payout?.forEach(async (payouts: Payout) => {
                const result = await axios.get(`${process.env.SERVICE_DAO}/provider/exists/${payouts.provider_id}`);
                if (result.data.exists) {
                    payouts.provider_exists = true;
                } else {
                    payouts.provider_exists = false;
                }
            });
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

    // REDUNDANT
    // updatePayout = async (req: Request, res: Response, next: NextFunction) => {
    //     try {
    //         const subtask_id = req.body.subtask_id;
    //         const payout = req.body.payout;
    //         const updated_by = req.body.updated_by;

    //         const result = await axios.post(`${process.env.SERVICE_PROJECT}/subtask/update/payout`, {
    //             subtask_id: subtask_id,
    //             payout: payout,
    //             updated_by: updated_by,
    //         });

    //         new UpdateSuccess(res, 'SUBTASK PAYOUT', result);
    //     } catch (err: any) {
    //         next(new ErrorException(err, 'Error while updating subtask payout'));
    //     }
    // };

    updateSubTaskStatus = async (req: Request, res: Response, next: NextFunction) => {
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

    updateSubTaskColumn = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const subtask_id: string = req.body.subtaskId;
            const col: number = req.body.col;
            const updated_by: string = req.body.updatedBy;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/subtask/update/column`, {
                subtask_id,
                col,
                updated_by,
            });
            res.status(201).send({ message: 'Subtask column updated successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Error while updating subtask column', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateSubtaskPosition = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const subtask_id: string = req.body.subtaskId;
            const position: number = req.body.position;
            const updated_by: string = req.body.updatedBy;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/subtask/update/position`, {
                subtask_id,
                position,
                updated_by,
            });
            res.status(201).send({ message: 'Subtask position updated successfully', data: result.data });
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

    archiveSubtask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const subtask_id: string = req.body.subtaskId;
            const archived: number = req.body.archived;
            const updated_by: string = req.body.updatedBy;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/subtask/archive`, {
                subtask_id,
                archived,
                updated_by,
            });
            res.status(201).send({ message: 'Subtask archive updated successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Error while archiving subtask', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getAllArchivedSubtask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(
                `${process.env.SERVICE_PROJECT}/subtask/getall/archived/${req.params.projectId}`
            );

            result.data.subtask.payout?.forEach(async (payouts: Payout) => {
                const result = await axios.get(`${process.env.SERVICE_DAO}/provider/exists/${payouts.provider_id}`);
                if (result.data.exists) {
                    payouts.provider_exists = true;
                } else {
                    payouts.provider_exists = false;
                }
            });

            res.status(201).send({ message: 'Archived Subtasks fetched successfully', data: result.data });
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
}
