import express from 'express';
import axios from 'axios';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';
import { JobPofile } from '../../utils/types';


const router = express.Router();


router.post('/api/jobprofile/create', requireAuth, verifyAuth, async (req, res) => {
    try {
        const jobProfile: JobPofile = req.body.jobProfile;
        const result = await axios.post(`${process.env.SERVICE_JOB}/profile/create`, {
            jobProfile: jobProfile,
        });
        res.status(201).send({ message: 'Job Profile Created Successfully', data: result.data });
    } catch (err: any) {
        if (err.response) {
        return res
            .status(err.response.status)
            .send({ message: 'Something went wrong while creating a job profile', error: err.response.data.message });
        } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
})

router.get('/api/jobprofile/list', requireAuth, verifyAuth, async (req, res) => {
    try {
        const result = await axios.get(`${process.env.SERVICE_JOB}/profile/list`);
        res.status(200).send({ message: 'Job Profile Retrieved Successfully', data: result.data });
    } catch (err: any) {
        if (err.response) {
        return res
            .status(err.response.status)
            .send({ message: 'Something went wrong while retrieving job profiles', error: err.response.data.message });
        } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
})


router.delete('/api/jobprofile/delete/:jobProfileId', requireAuth, verifyAuth, async (req, res) => {
    try {
        const result = await axios.delete(`${process.env.SERVICE_JOB}/profile/delete/${req.params.jobProfileId}`);
        res.status(200).send({ message: 'Job Profile Deleted Successfully', data: result.data });
    } catch (err: any) {
        if (err.response) {
        return res
            .status(err.response.status)
            .send({ message: 'Something went wrong while deleting a job profile', error: err.response.data.message });
        } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
})