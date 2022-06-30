import express from 'express';
import axios from 'axios';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';
import { Tag } from '../../utils/types';


const router = express.Router();

router.post('/api/tag/create', requireAuth, verifyAuth, async (req, res) => {
    try {
        const tag: Tag = req.body.tag;
        const result = await axios.post(`${process.env.SERVICE_JOB}/tag/create`, {
        tag: tag,
        });
        res.status(201).send({ message: 'Tag Created Successfully', data: result.data });
    } catch (err: any) {
        if (err.response) {
        return res
            .status(err.response.status)
            .send({ message: 'Something went wrong while creating a tag', error: err.response.data.message });
        } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
})


router.get('/api/tag/list', requireAuth, verifyAuth, async (req, res) => {
    try {
        const result = await axios.get(`${process.env.SERVICE_JOB}/tag/list`);
        res.status(200).send({ message: 'Tag Retrieved Successfully', data: result.data });
    } catch (err: any) {
        if (err.response) {
        return res
            .status(err.response.status)
            .send({ message: 'Something went wrong while retrieving tags', error: err.response.data.message });
        } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
})


router.delete('/api/tag/delete/:tagId', requireAuth, verifyAuth, async (req, res) => {
    try {
        const result = await axios.delete(`${process.env.SERVICE_JOB}/tag/delete/${req.params.tagId}`);
        res.status(200).send({ message: 'Tag Deleted Successfully', data: result.data });
    } catch (err: any) {
        if (err.response) {
        return res
            .status(err.response.status)
            .send({ message: 'Something went wrong while deleting a tag', error: err.response.data.message });
        } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
})


export { router as tagRouter };