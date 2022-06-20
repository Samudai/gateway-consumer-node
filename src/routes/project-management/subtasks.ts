import express from 'express';
import axios from 'axios';
import { BadRequestError } from '../../errors/badRequestError';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';
import { SubTask } from '../../utils/types';
import { adminRoleAuth, memberRoleAuth } from '../../middlewares/roleAuth';

const router = express.Router();

router.post('/api/subtask/create', adminRoleAuth, requireAuth, verifyAuth, async (req, res) => {
  const subtask: SubTask = req.body.subtask;
  let result;

  if (!subtask) {
    return res.status(400).send({ message: 'No Subtask provided' });
  }

  try {
    result = await axios.post(`${process.env.SERVICE_PROJECT}/subtask/create`, {
      subtask: subtask,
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
router.post('/api/subtask/update/:subtaskId', requireAuth, verifyAuth, async (req, res) => {
  const subtask: SubTask = req.body.subtask;
  let result;

  if (!subtask && !req.params.subtaskId) {
    return res.status(400).send({ message: 'No Subtask provided' });
  }

  try {
    result = await axios.post(`${process.env.SERVICE_PROJECT}/subtask/update/${req.params.subtaskId}`, {
      subtask: subtask,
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

router.get('/api/subtask/allsubtask/:taskId', memberRoleAuth, requireAuth, verifyAuth, async (req, res) => {
  let result;

  if (!req.params.taskId) {
    return res.status(400).send({ message: 'No Task id provided' });
  }

  try {
    result = await axios.get(`${process.env.SERVICE_PROJECT}/subtask/allsubtask/${req.params.taskId}`);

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

router.get('/api/subtask/:subtaskId', memberRoleAuth, requireAuth, verifyAuth, async (req, res) => {
  const subtaskId = req.params.subtaskId;
  let result;

  if (!subtaskId) {
    return res.status(400).send({ message: 'No Subtask id provided' });
  }

  try {
    result = await axios.get(`${process.env.SERVICE_PROJECT}/subtask/${subtaskId}`);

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

router.delete('/api/subtask/:subtaskId', adminRoleAuth, requireAuth, verifyAuth, async (req, res) => {
  const subtaskId = req.params.subtaskId;
  let result;

  if (!subtaskId) {
    return res.status(400).send({ message: 'No Subtask id provided' });
  }

  try {
    result = await axios.delete(`${process.env.SERVICE_PROJECT}/subtask/${subtaskId}`);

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

export { router as SubTaskRouter };
