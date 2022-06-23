import express from 'express';
import axios from 'axios';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';

const router = express.Router();

/**
 * @api {post} /create Create a new access for roles
 * @apiName CreateAccess
 * @apiGroup Access
 * @apiVersion 1.0.0
 * @apiDescription Create a new access for roles
 */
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

/**
 * @api {get} /getall/:guildId Get all access for roles of a guild
 * @apiName GetAllAccess
 * @apiGroup Access
 * @apiVersion 1.0.0
 * @apiDescription Get all access for roles of a guild
 */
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

/**
 * @api {get} /roleId Get all access for roles of a guild
 * @apiName GetAccessByRoleId
 * @apiGroup Access
 * @apiVersion 1.0.0
 * @apiDescription Get all access for roles of a guild
 */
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

/**
 * @api {post} /update/:roleId Update access for roles
 * @apiName UpdateAccess
 * @apiGroup Access
 * @apiVersion 1.0.0
 * @apiDescription Update access for roles
 * @apiParam {String} roleId Role id
 */
router.post('/api/access/update/:guildId', requireAuth, verifyAuth, async (req, res) => {
  try {
    const accessRoles = req.body.accessRoles;

    console.log(accessRoles);
    const result = await axios.post(`${process.env.SERVICE_AMS}/access/update/${req.params.guildId}`, { accessRoles });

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

/**
 * @api {delete} /delete/:guildId/:roleId Delete access for a role in a guild
 * @apiName DeleteAccessForRole
 * @apiGroup Access
 * @apiVersion 1.0.0
 * @apiDescription Delete access for a guild in a role
 */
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

/**
 * @api {delete} /delete/:guildId Delete access for a guild
 * @apiName DeleteAccessForGuild
 * @apiGroup Access
 * @apiVersion 1.0.0
 * @apiDescription Delete access for a guild
 */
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

/**
 * @api {get} /roles/:guildId Get all discord roles of a guild
 * @apiName GetAllRoles
 * @apiGroup Access
 * @apiVersion 1.0.0
 * @apiDescription Get all discord roles of a guild
 */
router.get('/api/discord/roles/:guildId', requireAuth, verifyAuth, async (req, res) => {
  try {
    const guildId = req.params.guildId;

    const result = await axios.get(`${process.env.SERVICE_DISCORD}/discord/getroles/${guildId}`);

    res.status(200).json({ message: 'Access retrieved successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res.status(500).send({
        message: 'Error while getting discord roles',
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
