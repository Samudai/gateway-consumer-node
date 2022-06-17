import express from 'express';
import axios from 'axios';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';

const router = express.Router();

router.post('/api/access/create', requireAuth, verifyAuth, async (req, res) => {
  try {
    const accessRoles = req.body.accessRoles;

    const result = await axios.post(`${process.env.SERVICE_AMS}/access/create`, { accessRoles });

    res.status(200).json({ message: 'Access created successfully', data: result.data.data });
  } catch (err: any) {
    if (err.response) {
      return res.status(500).send({
        message: 'Error while creating access roles',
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

router.get('/api/access/getall/:guildId', requireAuth, verifyAuth, async (req, res) => {
  try {
    const guildId = req.params.guildId;

    const result = await axios.get(`${process.env.SERVICE_AMS}/access/getall/${guildId}`);

    res.status(200).json({ message: 'Access retrieved successfully', data: result.data.data });
  } catch (err: any) {
    if (err.response) {
      return res.status(500).send({
        message: 'Error while getting access roles',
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

router.get('/api/access/:roleId', requireAuth, verifyAuth, async (req, res) => {
  try {
    const roleId = req.params.roleId;

    const result = await axios.get(`${process.env.SERVICE_AMS}/access/${roleId}`);

    res.status(200).json({ message: 'Access retrieved successfully', data: result.data.data });
  } catch (err: any) {
    if (err.response) {
      return res.status(500).send({
        message: 'Error while getting access roles',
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

router.post('/api/access/update', requireAuth, verifyAuth, async (req, res) => {
  try {
    const accessRoles = req.body.accessRoles;

    const result = await axios.post(`${process.env.SERVICE_AMS}/access/update`, { accessRoles });

    res.status(200).json({ message: 'Access updated successfully', data: result.data.data });
  } catch (err: any) {
    if (err.response) {
      return res.status(500).send({
        message: 'Error while updating access roles',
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

router.delete('/api/access/delete/:guildId/:roleId', requireAuth, verifyAuth, async (req, res) => {
  try {
    const guildId = req.params.guildId;
    const roleId = req.params.roleId;

    const result = await axios.delete(`${process.env.SERVICE_AMS}/access/delete/${guildId}/${roleId}`);

    res.status(200).json({ message: 'Access deleted successfully', data: result.data.data });
  } catch (err: any) {
    if (err.response) {
      return res.status(500).send({
        message: 'Error while deleting access roles',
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

router.delete('/api/access/delete/:guildId', requireAuth, verifyAuth, async (req, res) => {
  try {
    const guildId = req.params.guildId;

    const result = await axios.delete(`${process.env.SERVICE_AMS}/access/delete/${guildId}`);

    res.status(200).json({ message: 'Access deleted successfully', data: result.data.data });
  } catch (err: any) {
    if (err.response) {
      return res.status(500).send({
        message: 'Error while deleting access roles',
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

export { router as accessRouter };
