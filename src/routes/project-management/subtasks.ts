import express from 'express';
import axios from 'axios';
import { BadRequestError } from '../../errors/badRequestError';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';
import { SubTask } from '../../utils/types';
import { adminRoleAuth, memberRoleAuth } from '../../middlewares/roleAuth';

const router = express.Router();

/**
 * @api {post} /create Create a new subtask
 * @apiName CreateSubTask
 * @apiGroup SubTask
 * @apiVersion 1.0.0
 * @apiDescription Create a new subtask
 */
router.post('/api/subtask/create', adminRoleAuth, requireAuth, verifyAuth, async (req, res) => {
  try {
    const subtask: SubTask = req.body.subtask;

    const result = await axios.post(`${process.env.SERVICE_PROJECT}/subtask/create`, {
      subtask: subtask,
    });

    res.status(201).send({ message: 'SubTask Created Successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while creating subtask', error: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

/**
 * @api {post} /update/:subtaskId Update a subtask
 * @apiName UpdateSubTask
 * @apiGroup SubTask
 * @apiVersion 1.0.0
 * @apiDescription Update a subtask
 */
router.post('/api/subtask/update/:subtaskId', requireAuth, verifyAuth, async (req, res) => {
  try {
    const subtask: SubTask = req.body.subtask;

    const result = await axios.post(`${process.env.SERVICE_PROJECT}/subtask/update/${req.params.subtaskId}`, {
      subtask: subtask,
    });

    res.status(201).send({ message: 'SubTask Updated Successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while updating subtask', error: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

/**
 * @api {get} /allsubtask/:taskid Get all subtasks of a task
 * @apiName GetAllSubTasks
 * @apiGroup SubTask
 * @apiVersion 1.0.0
 * @apiDescription Get all subtasks of a task
 */
router.get('/api/subtask/allsubtask/:taskId', memberRoleAuth, requireAuth, verifyAuth, async (req, res) => {
  try {
    const result = await axios.get(`${process.env.SERVICE_PROJECT}/subtask/allsubtask/${req.params.taskId}`);

    res.status(200).send({ message: 'SubTasks fetched successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while fetching subtasks', error: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

/**
 * @api {get} /subtask/:subtaskId Get a subtask
 * @apiName GetSubTask
 * @apiGroup SubTask
 * @apiVersion 1.0.0
 * @apiDescription Get a subtask
 */
router.get('/api/subtask/:subtaskId', memberRoleAuth, requireAuth, verifyAuth, async (req, res) => {
  try {
    const subtaskId = req.params.subtaskId;

    const result = await axios.get(`${process.env.SERVICE_PROJECT}/subtask/${subtaskId}`);

    res.status(200).send({ message: 'SubTask fetched successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while fetching subtask', error: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

/**
 * @api {delete} /subtask/:subtaskId Delete a sub task
 * @apiName DeleteSubTask
 * @apiGroup SubTask
 * @apiVersion 1.0.0
 * @apiDescription Delete a sub task
 */
router.delete('/api/subtask/:subtaskId', adminRoleAuth, requireAuth, verifyAuth, async (req, res) => {
  try {
    const subtaskId = req.params.subtaskId;

    const result = await axios.delete(`${process.env.SERVICE_PROJECT}/subtask/${subtaskId}`);

    res.status(200).send({ message: 'SubTask deleted successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while deleting a subtask', error: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

export { router as SubTaskRouter };
