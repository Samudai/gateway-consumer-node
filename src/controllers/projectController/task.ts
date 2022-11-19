import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { AddSuccess, CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../helper/SuccessHandler';
import { bulkMemberMap, mapMemberToUsername } from '../../lib/memberUtils';
import { getTaskContributors } from '../../lib/project';
import { MemberEventContext, MemberEventType } from '../discoveryController/utils/enums';
import { MemberEvent } from '../discoveryController/utils/types';
import { ClanView } from '../memberController/utils/types';
import { IMember, Task, TaskAssign, TaskResponse } from './utils/types';

export class TaskController {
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
                    next(new CreateSuccess(result, 'TASK'));
                } catch (err: any) {
                    next(new CreateSuccess(result, 'TASK'));
                }
            }
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating task'));
        }
    };

    updateTask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const task: Task = req.body.task;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update`, {
                task: task,
            });
            next(new UpdateSuccess(result, 'TASK'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating task'));
        }
    };

    addFeedBack = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { taskId, feedback, updated_by } = req.body;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/feedback`, {
                task_id: taskId,
                feedback: feedback,
                updated_by: updated_by,
            });
            next(new AddSuccess(result, 'TASK FEEDBACK'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while adding feedback to task'));
        }
    };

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
            next(new CreateSuccess(result, 'TASK ASSIGNED'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while assigning task'));
        }
    };

    getTaskForProject = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/task/alltask/${req.params.projectId}`);

            const contributors = await getTaskContributors(req.params.projectId);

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
            next(new ErrorException(err, 'Something went wrong while fetching task for project'));
        }
    };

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

            next(new FetchSuccess(taskResponse, 'TASK'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching task'));
        }
    };

    updateTaskColumn = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { task_id, col, updated_by } = req.body;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/column`, {
                task_id: task_id,
                col: col,
                updated_by: updated_by,
            });
            next(new UpdateSuccess(result, 'TASK STATUS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating task status'));
        }
    };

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
                next(new DeleteSuccess(result, 'TASK'));
            }
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting task'));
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
    //                 .send({ message: 'Something went wrong while reviewing task', error: err.response.data });
    //         } else {
    //             return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    //         }
    //     }
    // };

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
            next(new UpdateSuccess(result, 'TASK POSITION'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating task position'));
        }
    };

    getMemberPersonalTask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/task/personaltask/${req.params.memberId}`);
            next(new FetchSuccess(result, 'MEMBER PERSONAL TASKS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching member personal tasks'));
        }
    };

    getMemberAssignedTask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/task/assignedtask/${req.params.memberId}`);
            next(new FetchSuccess(result, 'MEMBER ASSIGNED TASKS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching member assigned tasks'));
        }
    };

    updateColumnBulk = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const tasks = req.body.tasks;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/columnbulk`, {
                tasks: tasks,
            });

            res.status(201).send({ message: 'Task Status Updated Successfully', data: result.data });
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

    updateVCClaimStatus = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const task_id = req.body.task_id;
            const member_id = req.body.member_id;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/vcclaim`, {
                task_id: task_id,
                member_id: member_id,
            });
            next(new UpdateSuccess(result, 'TASK VC CLAIM STATUS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating task vc claim status'));
        }
    };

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
            next(new UpdateSuccess(result, 'TASK PAYMENT STATUS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating task payment status'));
        }
    };

    updatePayout = async (req: Request, res: Response) => {
        try {
            const task_id = req.body.task_id;
            const payout = req.body.payout;
            const updated_by = req.body.updated_by;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/payout`, {
                task_id: task_id,
                payout: payout,
                updated_by: updated_by,
            });

            res.status(201).send({ message: 'Task Payout Updated Successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while updating task payout',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updatePayout = async (req: Request, res: Response) => {
        try {
            const task_id = req.body.task_id;
            const payout = req.body.payout;
            const updated_by = req.body.updated_by;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/payout`, {
                task_id: task_id,
                payout: payout,
                updated_by: updated_by,
            });

            res.status(201).send({ message: 'Task Payout Updated Successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while updating task payout',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
