import axios from 'axios';
import express, { Request, Response } from 'express';
import { body } from 'express-validator';
import { requireAuth } from '../../middlewares/requireAuth';
import { adminRoleAuth, memberRoleAuth } from '../../middlewares/roleAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';
import { Member } from '../../utils/types';

const router = express.Router();

/**
 * @api {get} /api/member/searchbyid/:member_id Get Member by ID
 * @apiName GetMemberById
 * @apiGroup AccessManagement
 * @apiVersion 1.0.0
 * @apiDescription Get Member by ID
 */
router.get('/api/member/searchbyid/:member_id', adminRoleAuth, verifyAuth, requireAuth, async (req, res) => {
  const member_id: string = req.params.member_id;
  try {
    const member = await axios.get(`${process.env.SERVICE_MEMBER}/member/${member_id}`);

    res.status(200).send({ message: 'Fetched member data successfully', data: member.data });
  } catch (err: any) {
    if (err.response) {
      return res.status(err.response.status).send({
        message: 'Member with ID not found!',
        error: err.response.data.error,
      });
    } else {
      return res.status(500).send({
        message: 'Error while requesting data',
        error: JSON.stringify(err),
      });
    }
  }
});

/**
 * @api {get} /api/member/searchbywallet/:wallet_address Get Member by Wallet Address
 * @apiName GetMemberByWalletAddress
 * @apiGroup AccessManagement
 * @apiVersion 1.0.0
 * @apiDescription Get Member by Wallet Address
 */
router.get('/api/member/searchbywallet/:wallet_address', verifyAuth, requireAuth, async (req, res) => {
  try {
    const wallet_address = req.params.wallet_address;

    const member = await axios.get(`${process.env.SERVICE_MEMBER}/member/searchbywallet/${wallet_address}`);

    res.status(200).send({ message: 'Fetched member data successfully', data: member.data });
  } catch (err: any) {
    if (err.response) {
      return res.status(err.response.status).send({
        message: 'Member with wallet address not found!',
        error: err.response.data.error,
      });
    } else {
      return res.status(500).send({
        message: 'Error while requesting data',
        error: JSON.stringify(err),
      });
    }
  }
});

/**
 * @api {post} /api/member/update Update a member
 * @apiName UpdateMember
 * @apiGroup AccessManagement
 * @apiVersion 1.0.0
 * @apiDescription Update a member
 */

router.post('/api/member/update', verifyAuth, requireAuth, async (req, res) => {
  try {
    const member: Member = req.body.member;

    const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/update`, {
      member,
    });

    res.status(200).send({ message: 'Updated member data successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res.status(err.response.status).send({
        message: 'Error while updating member data',
        error: err.response.data.error,
      });
    } else {
      return res.status(500).send({
        message: 'Error while requesting data',
        error: JSON.stringify(err),
      });
    }
  }
});

/**
 * @api {post} /api/member/:member_id Delete a member
 * @apiName DeleteMember
 * @apiGroup AccessManagement
 * @apiVersion 1.0.0
 * @apiDescription Delete a member
 */
router.delete('/api/member/:member_id', adminRoleAuth, verifyAuth, requireAuth, async (req, res) => {
  try {
    const member_id = req.params.member_id;

    const result = await axios.delete(`${process.env.SERVICE_MEMBER}/member/${member_id}`);

    res.status(200).send({ message: 'Deleted member data successfully', data: result.data });
  } catch (err: any) {
    if (err.response) {
      return res.status(err.response.status).send({
        message: 'Error while deleting member data',
        error: err.response.data.error,
      });
    } else {
      return res.status(500).send({
        message: 'Error while requesting data',
        error: JSON.stringify(err),
      });
    }
  }
});

export { router as memberRouter };
