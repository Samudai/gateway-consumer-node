import express from 'express';
import axios from 'axios';
import { BadRequestError } from '../../errors/badRequestError';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';
import { Project } from '../../utils/types';
import { adminRoleAuth, memberRoleAuth } from '../../middlewares/roleAuth';

const router = express.Router();

/**
 * @api {post} /create Create a new project
 * @apiName CreateProject
 * @apiGroup Project
 * @apiVersion 1.0.0
 * @apiDescription Create a new project
 */
router.post('/api/project/create', adminRoleAuth, requireAuth, verifyAuth, async (req, res) => {
  try {
    const project: Project = req.body.project;
    const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/create`, {
      project: project,
    });

    res.status(201).send({ message: 'Project Created Successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while creating a project', error: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

/**
 * @api {post} /update/:projectId Update a project
 * @apiName UpdateProject
 * @apiGroup Project
 * @apiVersion 1.0.0
 * @apiDescription Update a project
 */
router.post('/api/project/update/:projectId', requireAuth, verifyAuth, async (req, res) => {
  try {
    const project: Project = req.body.project;

    const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/update/${req.params.projectId}`, {
      project: project,
    });

    res.status(201).send({ message: 'Project Updated Successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while updating a project', error: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

/**
 * @api {get} /getall/:guildId Get all projects
 * @apiName GetAllProjects
 * @apiGroup Project
 * @apiVersion 1.0.0
 * @apiDescription Get all projects
 */
router.get('/api/project/getall/', memberRoleAuth, requireAuth, verifyAuth, async (req, res) => {
  try {
    const result = await axios.get(`${process.env.SERVICE_PROJECT}/project/getall`);

    console.log(result);

    res.status(200).send({ message: 'Projects fetched successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while fetching projects', error: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

/**
 * @api {get} /get/:projectId Get a project
 * @apiName GetProject
 * @apiGroup Project
 * @apiVersion 1.0.0
 * @apiDescription Get a project
 */
router.get('/api/project/:projectId', memberRoleAuth, requireAuth, verifyAuth, async (req, res) => {
  try {
    const projectId = req.params.projectId;

    const result = await axios.get(`${process.env.SERVICE_PROJECT}/project/${projectId}`);

    res.status(200).send({ message: 'Project fetched successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while fetching project', error: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

router.get('/api/project/getall/:guildId', memberRoleAuth, requireAuth, verifyAuth, async (req, res) => {
  try {
    const guildId = req.params.guildId;

    const result = await axios.get(`${process.env.SERVICE_PROJECT}/project/listbyguildid/${guildId}`);

    res.status(200).send({ message: 'Projects fetched successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while fetching projects', error: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});
/**
 * @api {get} /:projectId Delete a project
 * @apiName DeleteProject
 * @apiGroup Project
 * @apiVersion 1.0.0
 * @apiDescription Delete a project
 */
router.delete('/api/project/:projectId', adminRoleAuth, requireAuth, verifyAuth, async (req, res) => {
  try {
    const projectId = req.params.projectId;

    const result = await axios.delete(`${process.env.SERVICE_PROJECT}/project/${projectId}`);

    res.status(200).send({ message: 'Project deleted successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while deleting a project', error: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

export { router as ProjectRouter };
