import express from 'express';
import axios from 'axios';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';
import { adminRoleAuth, memberRoleAuth } from '../../middlewares/roleAuth';
import { Opportunity } from '../../utils/types';

const router = express.Router();

router.post('/api/job/create', adminRoleAuth, requireAuth, verifyAuth, async (req, res) => {
  try {
    const opportunity: Opportunity = req.body.opportunity;
    const result = await axios.post(`${process.env.SERVICE_JOB}/job/create`, {
      opportunity: opportunity,
    });

    res.status(201).send({ message: 'Opportunity Created Successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while creating a opportunity', error: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

router.post('/api/job/update', requireAuth, verifyAuth, async (req, res) => {
  try {
    const opportunity: Opportunity = req.body.opportunity;
    const result = await axios.post(`${process.env.SERVICE_JOB}/job/update`, {
      opportunity: opportunity,
    });
    res.status(201).send({ message: 'Opportunity Updated Successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while updating a opportunity', error: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

router.get('/api/job/get/:jobId', requireAuth, verifyAuth, async (req, res) => {
  try {
    const result = await axios.get(`${process.env.SERVICE_JOB}/job/opportunitybyid/${req.params.jobId}`);
    res.status(200).send({ message: 'Opportunity Retrieved Successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while retrieving a opportunity', error: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

router.get('/api/job/get/:memberId', requireAuth, verifyAuth, async (req, res) => {
  try {
    const result = await axios.get(`${process.env.SERVICE_JOB}/job/opportunitybyuserid/${req.params.memberId}`);
    res.status(200).send({ message: 'Opportunities Retrieved Successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while retrieving opportunities', error: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

router.delete('/api/job/delete/:jobId', requireAuth, verifyAuth, async (req, res) => {
  try {
    const result = await axios.delete(`${process.env.SERVICE_JOB}/job/delete/${req.params.jobId}`);
    res.status(200).send({ message: 'Opportunity Deleted Successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while deleting a opportunity', error: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});


export {router as jobsRouter};