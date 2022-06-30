import express from 'express';
import axios from 'axios';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';
import { DAOPartner } from '../../utils/types';

const router = express.Router();

router.post('/api/daopartner/create', requireAuth, verifyAuth, async (req, res) => {
  try {
    const daoPartnerProfile: DAOPartner = req.body;
    const result = await axios.post(`${process.env.SERVICE_DAO}/partner/create`, { daoPartnerProfile });

    return res.status(200).send({
      message: 'DAOPartner created successfully',
      data: result.data,
    });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while creating a daopartner', error: err.response.data });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

router.get('/api/daopartner/:daoId', requireAuth, verifyAuth, async (req, res) => {
  try {
    const daoId = req.params.daoId;
    const result = await axios.get(`${process.env.SERVICE_DAO}/partner/list/${daoId}`);
    return res.status(200).send({
      message: 'DAOPartner fetched successfully',
      data: result.data,
    });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while fetching a daopartner', error: err.response.data });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

router.delete('/api/daopartner/:daoId/:partnerId', requireAuth, verifyAuth, async (req, res) => {
  try {
    const daoId = req.params.daoId;
    const partnerId = req.params.partnerId;
    const result = await axios.delete(`${process.env.SERVICE_DAO}/partner/delete/${daoId}/${partnerId}`);
    return res.status(200).send({
      message: 'DAOPartner deleted successfully',
      data: result.data,
    });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while deleting a daopartner', error: err.response.data });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

export { router as daopartnerRouter };
