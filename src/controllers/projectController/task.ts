import { Response, Request } from 'express';
import axios from 'axios';
import { Task, TaskAssign } from './utils/types';

export class TaskController {
    createTask = async (req: Request, res: Response) => {
        try {
            const task: Task = req.body.task;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/create`, {
                task: task,
            });

            res.status(201).send({ message: 'Task Created Successfully', data: result.data });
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

            res.status(201).send({ message: 'Task Fetched Successfully', data: result.data });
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

            res.status(201).send({ message: 'Task Fetched Successfully', data: result.data });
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

    updateTaskStatus = async (req: Request, res: Response) => {
        try {
            const { taskId, status, updated_by } = req.body;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/status`, {
                task_id: taskId,
                status: status,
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
            const result = await axios.delete(`${process.env.SERVICE_PROJECT}/task/${req.params.taskId}`);

            res.status(201).send({ message: 'Task Deleted Successfully', data: result.data });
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
            const status = req.body.status;
            const updated_by = req.body.updated_by;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/updateposition`, {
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
}
