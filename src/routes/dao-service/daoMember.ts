import express from 'express';
import axios from 'axios';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';
import { DAOMember } from '../../utils/types';

const router = express.Router();

router.post('/api/daomember/create', requireAuth, verifyAuth, async (req, res) => {
  try {
    const daoMemberProfile: DAOMember = req.body;
    const result = await axios.post(`${process.env.SERVICE_DAO}/member/create`, { daoMemberProfile });

    return res.status(200).send({
      message: 'DAOMember created successfully',
      data: result.data,
    });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while creating a daomember', error: err.response.data });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

router.get('/api/daomember/:daoId', requireAuth, verifyAuth, async (req, res) => {
  try {
    const daoId = req.params.daoId;
    const result = await axios.get(`${process.env.SERVICE_DAO}/member/list/${daoId}`);
    return res.status(200).send({
      message: 'DAOMember fetched successfully',
      data: result.data,
    });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while fetching a daomember', error: err.response.data });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

router.delete('/api/daomember/:daoId/:memberId', requireAuth, verifyAuth, async (req, res) => {
  try {
    const daoId = req.params.daoId;
    const memberId = req.params.memberId;
    const result = await axios.delete(`${process.env.SERVICE_DAO}/member/delete/${daoId}/${memberId}`);
    return res.status(200).send({
      message: 'DAOMember deleted successfully',
      data: result.data,
    });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while deleting a daomember', error: err.response.data });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

export { router as daomemberRouter };
