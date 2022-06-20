import express from 'express';
import axios from 'axios';
import { BadRequestError } from '../../errors/badRequestError';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';
import { Task } from '../../utils/types';
import { adminRoleAuth, memberRoleAuth } from '../../middlewares/roleAuth';

const router = express.Router();

router.post('/api/task/create', adminRoleAuth, requireAuth, verifyAuth, async (req, res) => {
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
    if (err.response) {
      return res.status(err.response.status).send({ message: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error' });
    }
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
    if (err.response) {
      return res.status(err.response.status).send({ message: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error' });
    }
  }
});

router.get('/api/task/alltask/:projectId', memberRoleAuth, requireAuth, verifyAuth, async (req, res) => {
  let result;

  if (!req.params.projectId) {
    throw new BadRequestError('Project id is required');
  }

  try {
    result = await axios.get(`${process.env.SERVICE_PROJECT}/task/alltask/${req.params.projectId}`);

    console.log(result);

    res.status(200).send({ message: result });
  } catch (err: any) {
    if (err.response) {
      return res.status(err.response.status).send({ message: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error' });
    }
  }
});

router.get('/api/task/:taskId', memberRoleAuth, requireAuth, verifyAuth, async (req, res) => {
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
    if (err.response) {
      return res.status(err.response.status).send({ message: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error' });
    }
  }
});

router.delete('/api/task/:taskId', adminRoleAuth, requireAuth, verifyAuth, async (req, res) => {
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
    if (err.response) {
      return res.status(err.response.status).send({ message: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error' });
    }
  }
});

export { router as TaskRouter };
