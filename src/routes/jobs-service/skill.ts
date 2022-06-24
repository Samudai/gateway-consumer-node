import express from 'express';
import axios from 'axios';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';
import { Skill } from '../../utils/types';

const router = express.Router();


router.post('/api/skill/create', requireAuth, verifyAuth, async (req, res) => {
    try {
        const skill: Skill = req.body.skill;
        const result = await axios.post(`${process.env.SERVICE_JOB}/skill/create`, {
        skill: skill,
        });
        res.status(201).send({ message: 'Skill Created Successfully', data: result.data });
    } catch (err: any) {
        if (err.response) {
        return res
            .status(err.response.status)
            .send({ message: 'Something went wrong while creating a skill', error: err.response.data.message });
        } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
})

router.get('/api/skill/list', requireAuth, verifyAuth, async (req, res) => {
    try {
        const result = await axios.get(`${process.env.SERVICE_JOB}/skill/list`);
        res.status(200).send({ message: 'Skill Retrieved Successfully', data: result.data });
    } catch (err: any) {
        if (err.response) {
        return res
            .status(err.response.status)
            .send({ message: 'Something went wrong while retrieving skills', error: err.response.data.message });
        } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
})


router.delete('/api/skill/delete/:skillId', requireAuth, verifyAuth, async (req, res) => {
    try {
        const result = await axios.delete(`${process.env.SERVICE_JOB}/skill/delete/${req.params.skillId}`);
        res.status(200).send({ message: 'Skill Deleted Successfully', data: result.data });
    } catch (err: any) {
        if (err.response) {
        return res
            .status(err.response.status)
            .send({ message: 'Something went wrong while deleting a skill', error: err.response.data.message });
        } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
})

export { router as skillRouter };