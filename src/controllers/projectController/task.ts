import { Response, Request } from 'express';
import axios from 'axios';
import { Task } from '../../utils/types';
import { Gnosis } from '../../lib/gnosis';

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

      const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/${req.params.taskId}`, {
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
      const { taskId, feedback } = req.body;

      const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/addfeedback`, {
        taskId: taskId,
        feedback: feedback,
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

  assignTask = async (req: Request, res: Response) => {
    try {
      const { taskId, assignee } = req.body;

      const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/assign`, {
        task_id: taskId,
        users: assignee,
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
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while fetching task for project', error: err.response.data });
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
      const { taskId, status } = req.body;

      const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/updatestatus`, {
        taskId: taskId,
        status: status,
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
      const taskId = req.params.taskId;
      const feedback = req.body.feedback;
      const { safeAddress, provider, chainId, receiver, valueInWei } = req.body.rewardTx;

      //Step 1: add feedback to task
      const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/addfeedback`, {
        taskId: taskId,
        feedback: feedback,
      });

      if (result.status === 201) {
        //Step 2: update task status to completed
        const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/updatestatus`, {
          taskId: taskId,
          status: 'done',
        });

        //based on completion we can dispurse the reward later based on payment mode selection
        const gnosis = new Gnosis();

        const txResult = await gnosis.gnosisInit(safeAddress, provider, chainId, receiver, valueInWei);
        console.log(txResult);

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
}
