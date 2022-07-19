import { Request, Response } from 'express';
import axios from 'axios';
import { Member } from '../../utils/types';

export class MemberController {
  getMemberById = async (req: Request, res: Response) => {
    try {
      const memberId = req.params.memberId;
      const result = await axios.get(`${process.env.SERVICE_MEMBER}/member/${memberId}`);
      return res.status(200).send({
        message: 'Member fetched successfully',
        data: result.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while fetching a member', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getMemberByWalletAddress = async (req: Request, res: Response) => {
    try {
      const walletAddress = req.params.walletAddress;
      const result = await axios.get(`${process.env.SERVICE_MEMBER}/member/searchbywallet/${walletAddress}`);
      return res.status(200).send({
        message: 'Member fetched successfully',
        data: result.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while fetching a member', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  updateMember = async (req: Request, res: Response) => {
    try {
      const member: Member = req.body.member;
      const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/update`, {
        member,
      });
      return res.status(201).send({
        message: 'Member updated successfully',
        data: result.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while updating a member', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };


  getMemberbyDiscordId = async (req: Request, res: Response) => { 
    try {
      const discordId = req.params.discordId;
      const result = await axios.get(`${process.env.SERVICE_MEMBER}/member/bydiscorduserid/${discordId}/`);
      return res.status(200).send({
        message: 'Member fetched successfully',
        data: result.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while fetching a member', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  }

  deleteMember = async (req: Request, res: Response) => {
    try {
      const memberId = req.params.memberId;
      const result = await axios.delete(`${process.env.SERVICE_MEMBER}/member/${memberId}`);
      return res.status(200).send({
        message: 'Member deleted successfully',
        data: result.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while deleting a member', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };
}
