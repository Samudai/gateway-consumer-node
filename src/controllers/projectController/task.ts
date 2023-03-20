import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import {
    AddSuccess,
    CreateSuccess,
    DeleteSuccess,
    FetchSuccess,
    UpdateSuccess,
} from '../../lib/helper/Responsehandler';
import { bulkMemberMap, mapMemberToUsername } from '../../lib/memberUtils';
import { getTaskContributors } from '../../lib/project';
import { MemberEventContext, MemberEventType } from '../discoveryController/utils/enums';
import { MemberEvent } from '../discoveryController/utils/types';
import { ClanView } from '../memberController/utils/types';
import { IMember, Task, TaskAssign, TaskResponse } from './utils/types';

export class TaskController {
    /**
     * POST /api/task/create
     * @summary createTask
     * @tags task
     * @security BasicAuth
     * @param {Task} request.body.required - Task type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createTask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const task: Task = req.body.task;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/create`, {
                task: task,
            });

            if (result.status === 200) {
                const memberEvent: MemberEvent = {
                    member_id: '',
                    event_type: MemberEventType.TASK_CREATED,
                    event_context: MemberEventContext.TASK,
                };
                try {
                    await axios.post(`${process.env.SERVICE_DISCOVERY}/events/member/create`, {
                        event: memberEvent,
                    });
                    return new CreateSuccess(res, 'TASK', result);
                } catch (err: any) {
                    return new CreateSuccess(res, 'TASK', result);
                }
            }
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating task'));
        }
    };

    /**
     * POST /api/task/update
     * @summary updateTask
     * @tags task
     * @security BasicAuth
     * @param {Task} request.body.required - Task type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateTask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const task: Task = req.body.task;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update`, {
                task: task,
            });
            return new UpdateSuccess(res, 'TASK', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating task'));
        }
    };

    /**
     * A type
     * @typedef {object} addFeed
     * @property {string} taskId.required - The taskId
     * @property {string} feedback.required - The feedback
     * @property {string} updated_by.required - The updated_by
     */

    /**
     * POST /api/task/feedback
     * @summary addFeedBack
     * @tags task
     * @security BasicAuth
     * @param {addFeed} request.body.required - addFeed type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    addFeedBack = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { taskId, feedback, updated_by } = req.body;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/feedback`, {
                task_id: taskId,
                feedback: feedback,
                updated_by: updated_by,
            });
            return new AddSuccess(res, 'TASK FEEDBACK', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while adding feedback to task'));
        }
    };

    /**
     * POST /api/task/assign
     * @summary assignTask
     * @tags task
     * @security BasicAuth
     * @param {TaskAssign} request.body.required - TaskAssign type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    assignTask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const taskAssign: TaskAssign = req.body.taskAssign;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/assignee`, {
                type: taskAssign.type,
                task_id: taskAssign.task_id,
                assignee_member: taskAssign.assignee_member,
                assignee_clan: taskAssign.assignee_clan,
                updated_by: taskAssign.updated_by,
            });
            return new CreateSuccess(res, 'TASK ASSIGNED', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while assigning task'));
        }
    };

    /**
     * GET /api/task/alltask/{projectId}
     * @summary getTaskForProject
     * @tags task
     * @security BasicAuth
     * @param {string} projectId.path.required - Enter a projectId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getTaskForProject = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result: any = await axios.get(`${process.env.SERVICE_PROJECT}/task/alltask/${req.params.projectId}`);

            const contributors = await getTaskContributors(req.params.projectId);

            if (result.data.tasks.length > 0) {
                result.data.tasks = await Promise.all(
                    result.data.tasks.map(async (task: TaskResponse) => {
                        const det = await mapMemberToUsername(task.created_by);
                        if (det) {
                            const created_by_member: IMember = {
                                member_id: det.member_id,
                                username: det.username,
                                profile_picture: det.profile_picture,
                                name: det.name,
                            };
                            return { ...task, created_by_member: created_by_member };
                        }
                        return task;
                    })
                );
            }
            if (result.data.tasks) {
                res.status(200).send({
                    message: 'Task Found Successfully',
                    data: result.data.tasks,
                    contributors: contributors,
                });
            } else {
                res.status(400).send({ message: 'Task Not Found', data: [], contributors: contributors });
            }
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching task for project'));
        }
    };

    /**
     * GET /api/task/{taskId}
     * @summary getTaskById
     * @tags task
     * @security BasicAuth
     * @param {string} taskId.path.required - Enter a taskId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getTaskById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/task/${req.params.taskId}`);
            const task: Task = result.data;
            let taskResponse: TaskResponse = { ...task };
            let assigned_members: IMember[] = [];
            let poc_member: IMember;

            if (task.assignee_member || task.assignee_clan) {
                if (task.assignee_member && task.assignee_member.length > 0) {
                    const members = await bulkMemberMap(task.assignee_member);
                    assigned_members = members;
                } else if (task.assignee_clan && task.assignee_clan.length > 0) {
                    let clans: ClanView[] = [];

                    for (let clanId of task.assignee_clan) {
                        const clanResult = await axios.get(`${process.env.SERVICE_CLAN}/clan/${clanId}`);
                        clans.push(clanResult.data.clan);
                    }

                    for (let clan of clans) {
                        assigned_members.push({
                            member_id: clan.clan_id,
                            username: clan.name,
                            profile_picture: clan.avatar,
                        });
                    }
                }
                taskResponse = { ...task, assignees: assigned_members };
            }
            if (task.poc_member_id) {
                const memberResult = await mapMemberToUsername(task.poc_member_id);
                if (memberResult) {
                    poc_member = {
                        member_id: memberResult.member_id,
                        username: memberResult.username,
                        profile_picture: memberResult.profile_picture,
                        name: memberResult.name,
                    };
                    taskResponse = { ...taskResponse, poc_member: poc_member };
                }
            }

            if (taskResponse.comments && taskResponse.comments.length > 0) {
                for (const comment of taskResponse.comments) {
                    const memberResult = await mapMemberToUsername(comment.author);
                    if (memberResult) {
                        comment.author_member = {
                            member_id: memberResult.member_id,
                            username: memberResult.username,
                            profile_picture: memberResult.profile_picture,
                            name: memberResult.name,
                        };
                    }
                }
            }

            return new FetchSuccess(res, 'TASK', taskResponse);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching task'));
        }
    };

    /**
     * A type
     * @typedef {object} upTCol
     * @property {string} taskId.required - The taskId
     * @property {string} col.required - The col
     * @property {string} updated_by.required - The updated_by
     */

    /**
     * POST /api/task/update/column
     * @summary updateTaskColumn
     * @tags task
     * @security BasicAuth
     * @param {upTCol} request.body.required - upTCol type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateTaskColumn = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { task_id, col, updated_by } = req.body;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/column`, {
                task_id: task_id,
                col: col,
                updated_by: updated_by,
            });
            return new UpdateSuccess(res, 'TASK STATUS', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating task status'));
        }
    };

    /**
     * DELETE /api/task/delete/{taskId}
     * @summary getTaskById
     * @tags task
     * @security BasicAuth
     * @param {string} taskId.path.required - Enter a taskId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteTask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const taskId: string = req.params.taskId;
            const member_id = res.locals.member_id;
            const result = await axios.delete(`${process.env.SERVICE_PROJECT}/task/${taskId}`);

            if (result.status === 200) {
                const memberEvent: MemberEvent = {
                    member_id: member_id,
                    event_type: MemberEventType.TASK_DELETED,
                    event_context: MemberEventContext.TASK,
                };
                await axios.post(`${process.env.SERVICE_DISCOVERY}/events/member/create`, {
                    event: memberEvent,
                });
                return new DeleteSuccess(res, 'TASK', result);
            }
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting task'));
        }
    };

    // reviewTask = async (req: Request, res: Response, next: NextFunction) => {
    //     try {
    //         const task_id = req.body.task_id;
    //         const feedback = req.body.feedback;
    //         const updated_by = req.body.updated_by;

    //         //Step 1: add feedback to task
    //         const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/feedback`, {
    //             task_id: task_id,
    //             feedback: feedback,
    //             updated_by: updated_by,
    //         });

    //         if (result.status === 201) {
    //             //Step 2: update task status to completed
    //             const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/updatestatus`, {
    //                 task_id: task_id,
    //                 status: 'done',
    //             });

    //             if (result.status === 200) {
    //                 const memberEvent: MemberEvent = {
    //                     member_id: updated_by,
    //                     event_type: MemberEventType.TASK_COMPLETED,
    //                     event_context: MemberEventContext.TASK,
    //                 };
    //                 await axios.post(`${process.env.SERVICE_DISCOVERY}/events/member/create`, {
    //                     event: memberEvent,
    //                 });
    //             }

    //             //based on completion we can dispurse the reward later based on payment mode selection
    //             return res.status(201).send({ message: 'Task Reviewed Successfully', data: result.data });
    //         }
    //     } catch (err: any) {
    //         if (err.response) {
    //             return res
    //                 .status(err.response.status)
    //                 .send({ message: 'Error while reviewing task', error: err.response.data });
    //         } else {
    //             return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    //         }
    //     }
    // };

    /**
     * A type
     * @typedef {object} upTPos
     * @property {string} project_id.required - The project_id
     * @property {string} task_id.required - The task_id
     * @property {string} position.required - The position
     * @property {string} col.required - The col
     * @property {string} updated_by.required - The updated_by
     */

    /**
     * POST /api/task/update/position
     * @summary updateTaskPosition
     * @tags task
     * @security BasicAuth
     * @param {upTPos} request.body.required - upTPos type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateTaskPosition = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const project_id = req.body.project_id;
            const task_id = req.body.task_id;
            const position = req.body.position;
            const status = req.body.col;
            const updated_by = req.body.updated_by;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/position`, {
                task_id: task_id,
                position: position,
                updated_by: updated_by,
                project_id: project_id,
                status: status,
            });
            return new UpdateSuccess(res, 'TASK POSITION', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating task position'));
        }
    };

    /**
     * GET /api/task/get/personaltask/{memberId}
     * @summary getMemberPersonalTask
     * @tags task
     * @security BasicAuth
     * @param {string} memberId.path.required - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getMemberPersonalTask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/task/personaltask/${req.params.memberId}`);
            return new FetchSuccess(res, 'MEMBER PERSONAL TASKS', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching member personal tasks'));
        }
    };

    /**
     * GET /api/task/get/assignedtask/{memberId}
     * @summary getMemberAssignedTask
     * @tags task
     * @security BasicAuth
     * @param {string} memberId.path.required - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getMemberAssignedTask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/task/assignedtask/${req.params.memberId}`);
            return new FetchSuccess(res, 'MEMBER ASSIGNED TASKS', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching member assigned tasks'));
        }
    };

    /**
     * POST /api/task/update/column/bulk
     * @summary updateColumnBulk
     * @tags task
     * @security BasicAuth
     * @param {Array<Task>} request.body.required - Task type array
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateColumnBulk = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const tasks = req.body.tasks;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/columnbulk`, {
                tasks: tasks,
            });
            return new UpdateSuccess(res, 'Task Status', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating task status'));
        }
    };

    /**
     * A type
     * @typedef {object} upVC
     * @property {string} task_id.required - The task_id
     * @property {string} member_id.required - The member_id
     */
    /**
     * POST /api/task/update/vcstatus
     * @summary updateVCClaimStatus
     * @tags task
     * @security BasicAuth
     * @param {upVC} request.body.required - upVC type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateVCClaimStatus = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const task_id = req.body.task_id;
            const member_id = req.body.member_id;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/vcclaim`, {
                task_id: task_id,
                member_id: member_id,
            });
            return new UpdateSuccess(res, 'TASK VC CLAIM STATUS', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating task vc claim status'));
        }
    };

    /**
     * A type
     * @typedef {object} upTPay
     * @property {string} task_id.required - The task_id
     * @property {string} payment_created.required - The payment_created
     * @property {string} updated_by.required - The updated_by
     */
    /**
     * POST /api/task/update/payment
     * @summary updateTaskPaymentStatus
     * @tags task
     * @security BasicAuth
     * @param {upTPay} request.body.required - upTPay type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateTaskPaymentStatus = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const task_id = req.body.task_id;
            const payment_created = req.body.payment_created;
            const updated_by = req.body.updated_by;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/paymentcreated`, {
                task_id: task_id,
                payment_created: payment_created,
                updated_by: updated_by,
            });
            return new UpdateSuccess(res, 'TASK PAYMENT STATUS', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating task payment status'));
        }
    };

    /**
     * A type
     * @typedef {object} upPout
     * @property {string} task_id.required - The task_id
     * @property {string} payout.required - The payout
     * @property {string} updated_by.required - The updated_by
     */
    /**
     * POST /api/task/update/payout
     * @summary updatePayout
     * @tags task
     * @security BasicAuth
     * @param {upPout} request.body.required - upPout type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updatePayout = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const task_id = req.body.task_id;
            const payout = req.body.payout;
            const updated_by = req.body.updated_by;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/payout`, {
                task_id: task_id,
                payout: payout,
                updated_by: updated_by,
            });

            return new UpdateSuccess(res, 'TASK PAYOUT', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating task payout'));
        }
    };
}
