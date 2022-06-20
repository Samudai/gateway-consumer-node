import express from 'express';
import axios from 'axios';
import { BadRequestError } from '../../errors/badRequestError';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';
import { Task } from '../../utils/types';
import { adminRoleAuth, memberRoleAuth } from '../../middlewares/roleAuth';

const router = express.Router();

/**
 * @api {post} /create Create a new task
 * @apiName CreateTask
 * @apiGroup Task
 * @apiVersion 1.0.0
 * @apiDescription Create a new task
 */
router.post('/api/task/create', adminRoleAuth, requireAuth, verifyAuth, async (req, res) => {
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
        .send({ message: 'Something went wrong while creating task', error: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

/**
 * @api {post} /update/:taskId Update a task
 * @apiName UpdateTask
 * @apiGroup Task
 * @apiVersion 1.0.0
 * @apiDescription Update a task
 */
router.post('/api/task/update/:taskId', requireAuth, verifyAuth, async (req, res) => {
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
        .send({ message: 'Something went wrong while updating task', error: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

/**
 * @api {post} /feedback Add a feedback to a task
 * @apiName AddFeedback
 * @apiGroup Task
 * @apiVersion 1.0.0
 * @apiDescription Add a feedback to a task
 */
router.post('/api/task/feedback', adminRoleAuth, requireAuth, verifyAuth, async (req, res) => {
  try {
    const { taskId, feedback } = req.body;

    const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/addfeedback`, {
      task_id: taskId,
      feedback: feedback,
    });

    res.status(201).send({ message: 'Feedback Added Successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res.status(err.response.status).send({ message: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error' });
    }
  }
});

/**
 * @api {get} /alltask/:projectId Get all tasks
 * @apiName GetAllTasks
 * @apiGroup Task
 * @apiVersion 1.0.0
 * @apiDescription Get all tasks
 */
router.get('/api/task/alltask/:projectId', memberRoleAuth, requireAuth, verifyAuth, async (req, res) => {
  try {
    const result = await axios.get(`${process.env.SERVICE_PROJECT}/task/alltask/${req.params.projectId}`);

    res.status(200).send({ message: 'All Tasks Fetched Successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while fetching all tasks', error: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

/**
 * @api {get} /task/:taskId Get a task
 * @apiName GetTask
 * @apiGroup Task
 * @apiVersion 1.0.0
 * @apiDescription Get a task
 */
router.get('/api/task/:taskId', memberRoleAuth, requireAuth, verifyAuth, async (req, res) => {
  try {
    const taskId = req.params.taskId;

    const result = await axios.get(`${process.env.SERVICE_PROJECT}/task/${taskId}`);

    res.status(200).send({ message: 'Task Fetched Successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while fetchings task', error: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

/**
 * @api {post} /task/updatestatus Updates the status of the task
 * @apiName UpdateTaskStatus
 * @apiGroup Task
 * @apiVersion 1.0.0
 * @apiDescription Updates the status of the task
 */
router.post('/api/task/updatestatus', adminRoleAuth, requireAuth, verifyAuth, async (req, res) => {
  try {
    const { taskId, status } = req.body;
    const result = await axios.post(`${process.env.SERVICE_PROJECT}/task/updatestatus`, {
      task_id: taskId,
      status: status,
    });

    res.status(201).send({ message: 'Task Status Updated Successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while updating tash status', error: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

/**
 * @api {delete} /task/:taskId Delete a task
 * @apiName DeleteTask
 * @apiGroup Task
 * @apiVersion 1.0.0
 * @apiDescription Delete a task
 */

router.delete('/api/task/:taskId', adminRoleAuth, requireAuth, verifyAuth, async (req, res) => {
  try {
    const taskId = req.params.taskId;

    const result = await axios.delete(`${process.env.SERVICE_PROJECT}/task/${taskId}`);

    res.status(200).send({ message: 'Task Deleted Successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while deleting task', error: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

export { router as TaskRouter };
