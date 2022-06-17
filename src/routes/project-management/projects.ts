import express from 'express';
import axios from 'axios';
import { BadRequestError } from '../../errors/badRequestError';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';
import { Project } from '../../utils/types';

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
    return res.status(400).send({ message: 'No project provided' });
  }

  try {
    result = await axios.post(`${process.env.SERVICE_PROJECT}/project/create`, {
      project: project,
    });


    res.status(201).send({ message: result.data });
  } catch (err: any) {
    if(err.response){
      return res.status(err.response.status).send({ message: err.response.data.message });
    }else{
      return res.status(500).send({ message: 'Internal server error' });
    }
  }
});

/**
 *
 */
router.post('/api/project/update/:projectId', requireAuth, verifyAuth, async (req, res) => {
  const project: Project = req.body.project;
  let result;

  if (!project) {
    return res.status(400).send({ message: 'No project provided' });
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
    return res.status(400).send({ message: 'No project id provided' });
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
    return res.status(400).send({ message: 'No project id provided' });
  }

  try {
    result = await axios.delete(`${process.env.SERVICE_PROJECT}/project/${projectId}`);

    console.log(result);

    res.status(201).send({ message: result });
  } catch (err: any) {
    throw new BadRequestError('Error while deleting project');
  }
});

export { router as ProjectRouter };
