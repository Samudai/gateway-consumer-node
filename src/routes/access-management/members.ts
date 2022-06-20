import axios from 'axios';
import express, { Request, Response } from 'express';
import { body } from 'express-validator';
import { requireAuth } from '../../middlewares/requireAuth';
import { adminRoleAuth } from '../../middlewares/roleAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';
import { Member } from '../../utils/types';

const router = express.Router();

router.get('/api/member/searchbyid/:member_id', adminRoleAuth, verifyAuth, requireAuth, async (req, res) => {
  const member_id: string = req.params.member_id;
  try {
    const member = await axios.get(`${process.env.SERVICE_MEMBER}/member/${member_id}`);
    res.status(200).send({ data: member.data });
  } catch (err: any) {
    return res.status(500).send({
      message: 'Error while requesting data',
      error: JSON.stringify(err),
    });
  }
});

router.get('/api/member/searchbywallet/:wallet_address', verifyAuth, requireAuth, async (req, res) => {
  const wallet_address = req.params.wallet_address;
  try {
    const member = await axios.get(`${process.env.SERVICE_MEMBER}/member/searchbywallet/${wallet_address}`);
    res.status(200).send({ data: member.data });
  } catch (err: any) {
    return res.status(500).send({
      message: 'Error while requesting data',
      error: JSON.stringify(err),
    });
  }
});

router.post('/api/member/update', verifyAuth, requireAuth, async (req, res) => {
  const member: Member = req.body.member;

  try {
    const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/update`, {
      member,
    });
    console.log(result);
    res.status(200).send({ data: result.data });
  } catch (err: any) {
    return res.status(500).send({
      message: 'Error while requesting data',
      error: JSON.stringify(err),
    });
  }
});

router.delete('/api/member/:member_id', adminRoleAuth, verifyAuth, requireAuth, async (req, res) => {
  const member_id = req.params.member_id;
  console.log(member_id);
  try {
    const result = await axios.delete(`${process.env.SERVICE_MEMBER}/member/${member_id}`);
    console.log(result);
    res.status(200).send({ data: result.data });
  } catch (err: any) {
    return res.status(500).send({
      message: 'Error while requesting data',
      error: JSON.stringify(err),
    });
  }
});

export { router as memberRouter };
