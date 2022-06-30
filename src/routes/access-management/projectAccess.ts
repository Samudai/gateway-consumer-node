import express from 'express';
import axios from 'axios';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';

const router = express.Router();

router.post('/api/projectaccess/create', requireAuth, verifyAuth, async (req, res) => {
  try {
    const projectAccess = req.body.projectAccess;

    const result = await axios.post(`${process.env.SERVICE_AMS}/projectaccess/create`, { projectAccess });

    res.status(200).json({ message: 'Project access created successfully', data: result.data.data });
  } catch (err: any) {
    if (err.response) {
      return res.status(500).send({
        message: 'Error while creating project access',
        error: err.response.data.error,
      });
    } else if (err.request) {
      return res.status(500).send({
        message: 'Error while requesting data',
        error: JSON.stringify(err.request),
      });
    }
  }
});

router.get('/api/projectaccess/get/:projectId', requireAuth, verifyAuth, async (req, res) => {
  try {
    const projectId = req.params.projectId;

    const result = await axios.get(`${process.env.SERVICE_AMS}/projectaccess/get/${projectId}`);

    res.status(200).json({ message: 'Project access retrieved successfully', data: result.data.data });
  } catch (err: any) {
    if (err.response) {
      return res.status(500).send({
        message: 'Error while getting project access',
        error: err.response.data.error,
      });
    } else if (err.request) {
      return res.status(500).send({
        message: 'Error while requesting data',
        error: JSON.stringify(err.request),
      });
    }
  }
});

router.post('/api/projectaccess/update', requireAuth, verifyAuth, async (req, res) => {
  try {
    const projectAccess = req.body.projectAccess;

    const result = await axios.post(`${process.env.SERVICE_AMS}/projectaccess/update/${projectAccess.project_id}`, {
      projectAccess,
    });

    res.status(200).json({ message: 'Project access updated successfully', data: result.data.data });
  } catch (err: any) {
    if (err.response) {
      return res.status(500).send({
        message: 'Error while updating project access',
        error: err.response.data.error,
      });
    } else if (err.request) {
      return res.status(500).send({
        message: 'Error while requesting data',
        error: JSON.stringify(err.request),
      });
    }
  }
});

router.delete('/api/projectaccess/delete/:projectId', requireAuth, verifyAuth, async (req, res) => {
  try {
    const projectId = req.params.projectId;

    const result = await axios.delete(`${process.env.SERVICE_AMS}/projectaccess/delete/${projectId}`);

    res.status(200).json({ message: 'Project access deleted successfully', data: result.data.data });
  } catch (err: any) {
    if (err.response) {
      return res.status(500).send({
        message: 'Error while deleting project access',
        error: err.response.data.error,
      });
    } else if (err.request) {
      return res.status(500).send({
        message: 'Error while requesting data',
        error: JSON.stringify(err.request),
      });
    }
  }
});

export { router as projectAccessRouter };
