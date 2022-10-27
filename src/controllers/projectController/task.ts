import axios from 'axios';
import { Request, Response } from 'express';
import { bulkMemberMap } from '../../lib/memberUtils';
import { MemberEventContext, MemberEventType } from '../discoveryController/utils/enums';
import { MemberEvent } from '../discoveryController/utils/types';
import { ClanView } from '../memberController/utils/types';
import { IMember, Task, TaskAssign, TaskResponse } from './utils/types';

export class TaskController {
    createTask = async (req: Request, res: Response) => {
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
                    res.status(201).send({ message: 'Task Created Successfully', data: result.data });
                } catch (err: any) {
                    res.status(201).send({ message: 'Task Created Successfully', data: result.data });
                }
            }
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while creating task', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateTask = async (req: Request, res: Response) => {
        try {
            const task: Task = req.body.task;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update`, {
                task: task,
            });

            res.status(201).send({ message: 'Task Updated Successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating task', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    addFeedBack = async (req: Request, res: Response) => {
        try {
            const { taskId, feedback, updated_by } = req.body;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/feedback`, {
                task_id: taskId,
                feedback: feedback,
                updated_by: updated_by,
            });

            res.status(201).send({ message: 'Task Feedback Successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while adding feedback to task', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    // assignTaskForMember = async (req: Request, res: Response) => {
    //   try {
    //     const taskId: string = req.body.taskId;
    //     const assignee_member: string[] = req.body.members;

    //     const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/assign`, {
    //       task_id: taskId,
    //       assignee_member: assignee_member,
    //     });

    //     res.status(201).send({ message: 'Task Assigned Successfully', data: result.data });
    //   } catch (err: any) {
    //     if (err.response) {
    //       return res
    //         .status(err.response.status)
    //         .send({ message: 'Something went wrong while assigning task', error: err.response.data });
    //     } else {
    //       return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    //     }
    //   }
    // };

    // assignTaskForClan = async (req: Request, res: Response) => {
    //   try {
    //     const task_id: string = req.body.taskId;
    //     const assignee_clan: string[] = req.body.clans;

    //     const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/assign/clan`, {
    //       task_id: task_id,
    //       assignee_clan: assignee_clan,
    //     });

    //     res.status(201).send({ message: 'Task Assigned Successfully', data: result.data });
    //   } catch (err: any) {
    //     if (err.response) {
    //       return res
    //         .status(err.response.status)
    //         .send({ message: 'Something went wrong while assigning task', error: err.response.data });
    //     } else {
    //       return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    //     }
    //   }
    // };

    assignTask = async (req: Request, res: Response) => {
        try {
            const taskAssign: TaskAssign = req.body.taskAssign;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/assignee`, {
                type: taskAssign.type,
                task_id: taskAssign.task_id,
                assignee_member: taskAssign.assignee_member,
                assignee_clan: taskAssign.assignee_clan,
                updated_by: taskAssign.updated_by,
            });

            res.status(201).send({ message: 'Task Assigned Successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while assigning task', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getTaskForProject = async (req: Request, res: Response) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/task/alltask/${req.params.projectId}`);
            if (result.data.tasks) {
                res.status(200).send({ message: 'Task Found Successfully', data: result.data.tasks });
            } else {
                res.status(400).send({ message: 'Task Not Found', data: [] });
            }
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while fetching task for project',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getTaskById = async (req: Request, res: Response) => {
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
                const memberResult = await axios.post(`${process.env.SERVICE_MEMBER}/member/fetch`, {
                    type: 'member_id',
                    member_id: task.poc_member_id,
                });
                poc_member = {
                    member_id: memberResult.data.member.member_id,
                    username: memberResult.data.member.username,
                    profile_picture: memberResult.data.member.profile_picture,
                };
                taskResponse = { ...taskResponse, poc_member: poc_member };
            }
            res.status(200).send({ message: 'Task Fetched Successfully', data: taskResponse });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching task', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateTaskColumn = async (req: Request, res: Response) => {
        try {
            const { taskId, col, updated_by } = req.body;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/column`, {
                task_id: taskId,
                col: col,
                updated_by: updated_by,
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

    deleteTask = async (req: Request, res: Response) => {
        try {
            const taskId: string = req.params.taskId;
            const createdBy: string = req.query.createdBy ? req.query.createdBy.toString() : '';
            const result = await axios.delete(`${process.env.SERVICE_PROJECT}/task/${taskId}`);

            if (result.status === 200) {
                const memberEvent: MemberEvent = {
                    member_id: createdBy,
                    event_type: MemberEventType.TASK_DELETED,
                    event_context: MemberEventContext.TASK,
                };
                await axios.post(`${process.env.SERVICE_DISCOVERY}/events/member/create`, {
                    event: memberEvent,
                });
                res.status(201).send({ message: 'Task Deleted Successfully', data: result.data });
            }
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while deleting task', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    reviewTask = async (req: Request, res: Response) => {
        try {
            const taskId = req.body.taskId;
            const feedback = req.body.feedback;
            const updated_by = req.body.updated_by;

            //Step 1: add feedback to task
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/addfeedback`, {
                task_id: taskId,
                feedback: feedback,
                updated_by: updated_by,
            });

            if (result.status === 201) {
                //Step 2: update task status to completed
                const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/updatestatus`, {
                    task_id: taskId,
                    status: 'done',
                });

                if (result.status === 200) {
                    const memberEvent: MemberEvent = {
                        member_id: updated_by,
                        event_type: MemberEventType.TASK_COMPLETED,
                        event_context: MemberEventContext.TASK,
                    };
                    await axios.post(`${process.env.SERVICE_DISCOVERY}/events/member/create`, {
                        event: memberEvent,
                    });
                }

                //based on completion we can dispurse the reward later based on payment mode selection
                return res.status(201).send({ message: 'Task Reviewed Successfully', data: result.data });
            }
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while reviewing task', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateTaskPosition = async (req: Request, res: Response) => {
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

            res.status(201).send({ message: 'Task Position Updated Successfully', data: result.data });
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

    getMemberPersonalTask = async (req: Request, res: Response) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/task/personaltask/${req.params.memberId}`);

            res.status(200).send({ message: 'Member Personal Tasks Fetched Successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while fetching member personal tasks',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getMemberAssignedTask = async (req: Request, res: Response) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/task/assignedtask/${req.params.memberId}`);

            res.status(200).send({ message: 'Member Assigned Tasks Fetched Successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while fetching member assigned tasks',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateColumnBulk = async (req: Request, res: Response) => {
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
}
