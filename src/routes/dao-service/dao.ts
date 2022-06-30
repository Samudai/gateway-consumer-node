import express from 'express';
import axios from 'axios';
import { DAO } from '../../utils/types';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';

const router = express.Router();

router.post('/api/dao/create', requireAuth, verifyAuth, async (req, res) => {
  try {
    const daoProfile: DAO = req.body.daoProfile;
    const result = await axios.post(`${process.env.SERVICE_DAO}/dao/create`, {
      dao: daoProfile,
    });

    return res.status(200).send({
      message: 'DAO created successfully',
      data: result.data,
    });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while creating a dao', error: err.response.data });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

router.get('/api/dao/:daoId', requireAuth, verifyAuth, async (req, res) => {
  try {
    const daoId = req.params.daoId;
    const result = await axios.get(`${process.env.SERVICE_DAO}/dao/${daoId}`);
    return res.status(200).send({
      message: 'DAO fetched successfully',
      data: result.data,
    });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while fetching a dao', error: err.response.data });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

router.post('/api/dao/update', requireAuth, verifyAuth, async (req, res) => {
  try {
    const daoProfile: DAO = req.body;
    const result = await axios.post(`${process.env.SERVICE_DAO}/dao/update`, {
      dao: daoProfile,
    });
    return res.status(201).send({
      message: 'DAO updated successfully',
      data: result.data,
    });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while updating a dao', error: err.response.data });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

export { router as daoRouter };
