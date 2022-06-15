import express from "express";
import axios from "axios";
import { BadRequestError } from '../errors/badRequestError';
import { requireAuth } from '../middlewares/requireAuth';
import { verifyAuth } from '../middlewares/verifyAuth';
import { SubTask } from "../utils/types";

const router = express.Router();

router.post('/api/subtask/create', requireAuth, verifyAuth, async (req, res) => {
    const subtask: SubTask = req.body.subtask;
    let result;
  
    if (!subtask) {
      throw new BadRequestError('subtask data is required');
    }
  
    try {
      result = await axios.post(`${process.env.SERVICE_PROJECT}/subtask/create`, {
        subtask: subtask,
      });
  
      console.log(result);
  
      res.status(201).send({ message: result });
    } catch (err: any) {
      throw new BadRequestError('Error while creating subtask');
    }
  });
  
  /**
   *
   */
  router.post('/api/subtask/update/:subtaskId', requireAuth, verifyAuth, async (req, res) => {
    const subtask: SubTask = req.body.subtask;
    let result;
  
    if (!subtask && !req.params.subtaskId) {
      throw new BadRequestError('subtask data is required');
    }
  
    try {
      result = await axios.post(`${process.env.SERVICE_PROJECT}/subtask/update/${req.params.subtaskId}`, {
        subtask: subtask,
      });
  
      console.log(result);
  
      res.status(201).send({ message: result });
    } catch (err: any) {
      throw new BadRequestError('Error while updating subtask');
    }
  });
  
  router.get('/api/subtask/allsubtask/:taskId', requireAuth, verifyAuth, async (req, res) => {
    let result;
  
    if (!req.params.taskId) {
        throw new BadRequestError('Task id is required');
    }
      
    try {
      result = await axios.get(`${process.env.SERVICE_PROJECT}/subtask/allsubtask/${req.params.taskId}`);
  
      console.log(result);
  
      res.status(201).send({ message: result });
    } catch (err: any) {
      throw new BadRequestError('Error while getting all subtasks');
    }
  });
  
  router.get('/api/subtask/:subtaskId', requireAuth, verifyAuth, async (req, res) => {
    const subtaskId = req.params.subtaskId;
    let result;
  
    if (!subtaskId) {
      throw new BadRequestError('subtask id is required');
    }
  
    try {
      result = await axios.get(`${process.env.SERVICE_PROJECT}/subtask/${subtaskId}`);
  
      console.log(result);
  
      res.status(201).send({ message: result });
    } catch (err: any) {
      throw new BadRequestError('Error while getting subtask');
    }
  });
  
  router.delete('/api/subtask/:subtaskId', requireAuth, verifyAuth, async (req, res) => {
    const subtaskId = req.params.subtaskId;
    let result;
  
    if (!subtaskId) {
      throw new BadRequestError('subtask id is required');
    }
  
    try {
      result = await axios.delete(`${process.env.SERVICE_PROJECT}/subtask/${subtaskId}`);
  
      console.log(result);
  
      res.status(201).send({ message: result });
    } catch (err: any) {
      throw new BadRequestError('Error while deleting subtask');
    }
  });
  
  export {router as SubTaskRouter};
  