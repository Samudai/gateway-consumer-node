import express from 'express';
import axios from 'axios';
import { Applicant } from '../../utils/types';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';

const router = express.Router();

router.post('/api/applicant/create', requireAuth, verifyAuth, async (req, res) => {
  try {
    const applicant: Applicant = req.body.applicant;
    const result = await axios.post(`${process.env.SERVICE_JOB}/applicant/create`, {
      applicant: applicant,
    });
    res.status(201).send({ message: 'Applicant Created Successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while creating a applicant', error: err.response.data.message });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});


router.get('/api/applicant/get/:applicantId', requireAuth, verifyAuth, async (req, res) => {
    try {
        const result = await axios.get(`${process.env.SERVICE_JOB}/applicant/get/${req.params.applicantId}`);
        res.status(200).send({ message: 'Applicant Retrieved Successfully', data: result.data });
    } catch (err: any) {
        if (err.response) {
        return res
            .status(err.response.status)
            .send({ message: 'Something went wrong while retrieving a applicant', error: err.response.data.message });
        } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
})

router.delete('/api/applicant/delete/:applicantId', requireAuth, verifyAuth, async (req, res) => {
    try {
        const result = await axios.delete(`${process.env.SERVICE_JOB}/applicant/delete/${req.params.applicantId}`);
        res.status(200).send({ message: 'Applicant Deleted Successfully', data: result.data });
    } catch (err: any) {
        if (err.response) {
        return res
            .status(err.response.status)
            .send({ message: 'Something went wrong while deleting a applicant', error: err.response.data.message });
        } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
})


export {router as applicantRouter};