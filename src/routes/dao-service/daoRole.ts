import express from 'express';
import axios from 'axios';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';
import { DAORole } from '../../utils/types';

const router = express.Router();

router.post('/api/daorole/create', requireAuth, verifyAuth, async (req, res) => {
  try {
    const daoRole: DAORole = req.body;
    const result = await axios.post(`${process.env.SERVICE_DAO}/role/create`, { daoRole });

    return res.status(200).send({
      message: 'DAO role created successfully',
      data: result.data,
    });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while creating a dao role', error: err.response.data });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

router.get('/api/daorole/:daoId', requireAuth, verifyAuth, async (req, res) => {
  try {
    const daoId = req.params.daoId;
    const result = await axios.get(`${process.env.SERVICE_DAO}/role/list/${daoId}`);
    return res.status(200).send({
      message: 'DAO role fetched successfully',
      data: result.data,
    });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while fetching a dao role', error: err.response.data });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

router.delete('/api/daorole/:daoId/:roleId', requireAuth, verifyAuth, async (req, res) => {
  try {
    const daoId = req.params.daoId;
    const roleId = req.params.roleId;
    const result = await axios.delete(`${process.env.SERVICE_DAO}/role/delete/${daoId}/${roleId}`);
    return res.status(200).send({
      message: 'DAO role deleted successfully',
      data: result.data,
    });
  } catch (err: any) {
    if (err.response) {
      return res
        .status(err.response.status)
        .send({ message: 'Something went wrong while deleting a dao role', error: err.response.data });
    } else {
      return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    }
  }
});

export { router as daoroleRouter };
