import express from 'express';
import axios from 'axios';
import { BadRequestError } from '../../errors/badRequestError';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';
import { Task } from '../../utils/types';

const router = express.Router();

router.post('/api/task/create', requireAuth, verifyAuth, async (req, res) => {
  const task: Task = req.body.task;
  let result;

  if (!task) {
    throw new BadRequestError('Task data is required');
  }

  try {
    result = await axios.post(`${process.env.SERVICE_PROJECT}/task/create`, {
      task: task,
    });

    console.log(result);

    res.status(201).send({ message: result });
  } catch (err: any) {
    throw new BadRequestError('Error while creating Task');
  }
});

/**
 *
 */
router.post('/api/task/update/:taskId', requireAuth, verifyAuth, async (req, res) => {
  const task: Task = req.body.task;
  let result;

  if (!task) {
    throw new BadRequestError('Task data is required');
  }

  try {
    result = await axios.post(`${process.env.SERVICE_PROJECT}/task/update/${req.params.taskId}`, {
      task: task,
    });

    console.log(result);

    res.status(201).send({ message: result });
  } catch (err: any) {
    throw new BadRequestError('Error while updating Task');
  }
});

router.get('/api/task/alltask/:projectId', requireAuth, verifyAuth, async (req, res) => {
  let result;

  if (!req.params.projectId) {
    throw new BadRequestError('Project id is required');
  }

  try {
    result = await axios.get(`${process.env.SERVICE_PROJECT}/task/alltask/${req.params.projectId}`);

    console.log(result);

    res.status(200).send({ message: result });
  } catch (err: any) {
    throw new BadRequestError('Error while getting all projects');
  }
});

router.get('/api/task/:taskId', requireAuth, verifyAuth, async (req, res) => {
  const taskId = req.params.taskId;
  let result;

  if (!taskId) {
    throw new BadRequestError('Task id is required');
  }

  try {
    result = await axios.get(`${process.env.SERVICE_PROJECT}/task/${taskId}`);

    console.log(result);

    res.status(200).send({ message: result });
  } catch (err: any) {
    throw new BadRequestError('Error while getting project');
  }
});

router.delete('/api/task/:taskId', requireAuth, verifyAuth, async (req, res) => {
  const taskId = req.params.taskId;
  let result;

  if (!taskId) {
    throw new BadRequestError('Project id is required');
  }

  try {
    result = await axios.delete(`${process.env.SERVICE_PROJECT}/task/${taskId}`);

    console.log(result);

    res.status(200).send({ message: result });
  } catch (err: any) {
    throw new BadRequestError('Error while deleting project');
  }
});


export {router as TaskRouter}