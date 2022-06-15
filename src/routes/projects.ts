import express from 'express';
import axios from 'axios';
import { BadRequestError } from '../errors/badRequestError';
import { requireAuth } from '../middlewares/requireAuth';
import { verifyAuth } from '../middlewares/verifyAuth';
import { Project } from '../utils/types';

const router = express.Router();

/**
 * @api {post} /create Create a new project
 * @apiName CreateProject
 * @apiGroup Project
 * @apiVersion 1.0.0
 * @apiDescription Create a new project
 */
router.post('/api/project/create', requireAuth, verifyAuth, async (req, res) => {
  const project: Project = req.body.project;
  let result;

  if (!project) {
    throw new BadRequestError('Project data is required');
  }

  try {
    result = await axios.post(`${process.env.SERVICE_PROJECT}/project/create`, {
      project: project,
    });

    console.log(result);

    res.status(201).send({ message: result });
  } catch (err: any) {
    throw new BadRequestError('Error while creating project');
  }
});

/**
 *
 */
router.post('/api/project/update/:projectId', requireAuth, verifyAuth, async (req, res) => {
  const project: Project = req.body.project;
  let result;

  if (!project) {
    throw new BadRequestError('Project data is required');
  }

  try {
    result = await axios.post(`${process.env.SERVICE_PROJECT}/project/update/${req.params.projectId}`, {
      project: project,
    });

    console.log(result);

    res.status(201).send({ message: result });
  } catch (err: any) {
    throw new BadRequestError('Error while updating project');
  }
});

router.get('/api/project/getall', requireAuth, verifyAuth, async (req, res) => {
  let result;

  try {
    result = await axios.get(`${process.env.SERVICE_PROJECT}/project/getall`);

    console.log(result);

    res.status(201).send({ message: result });
  } catch (err: any) {
    throw new BadRequestError('Error while getting all projects');
  }
});

router.get('/api/project/:projectId', requireAuth, verifyAuth, async (req, res) => {
  const projectId = req.params.projectId;
  let result;

  if (!projectId) {
    throw new BadRequestError('Project id is required');
  }

  try {
    result = await axios.get(`${process.env.SERVICE_PROJECT}/project/${projectId}`);

    console.log(result);

    res.status(201).send({ message: result });
  } catch (err: any) {
    throw new BadRequestError('Error while getting project');
  }
});

router.delete('/api/project/:projectId', requireAuth, verifyAuth, async (req, res) => {
  const projectId = req.params.projectId;
  let result;

  if (!projectId) {
    throw new BadRequestError('Project id is required');
  }

  try {
    result = await axios.delete(`${process.env.SERVICE_PROJECT}/project/${projectId}`);

    console.log(result);

    res.status(201).send({ message: result });
  } catch (err: any) {
    throw new BadRequestError('Error while deleting project');
  }
});

export {router as ProjectRouter};
