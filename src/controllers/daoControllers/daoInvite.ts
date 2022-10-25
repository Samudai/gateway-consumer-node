import axios from 'axios';
import { Request, Response } from 'express';
import { DAOInvite } from './utils/types';

export class DAOInviteController {
  create = async (req: Request, res: Response) => {
    try {
      const invite: DAOInvite = req.body.invite;
      const result = await axios.post(`${process.env.SERVICE_DAO}/daoinvite/create`, {
        invite: invite,
      });
      return res.status(200).send({
        message: 'DAO invite created successfully',
        data: result.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while creating a dao invite', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  update = async (req: Request, res: Response) => {
    try {
      const invite: DAOInvite = req.body.invite;
      const result = await axios.put(`${process.env.SERVICE_DAO}/daoinvite/update`, {
        invite: invite,
      });
      return res.status(200).send({
        message: 'DAO invite updated successfully',
        data: result.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while updating a dao invite', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getInviteForDAO = async (req: Request, res: Response) => {
    try {
      const daoId = req.params.daoId;
      const result = await axios.get(`${process.env.SERVICE_DAO}/daoinvite/list/${daoId}`);
      return res.status(200).send({
        message: 'DAO invite fetched successfully',
        data: result.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while fetching a dao invite', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getByReceiverId = async (req: Request, res: Response) => {
    try {
      const receiverId = req.params.receiverId;
      const result = await axios.get(`${process.env.SERVICE_DAO}/daoinvite/list/byreceiverid/${receiverId}`);
      return res.status(200).send({
        message: 'DAO invite fetched successfully',
        data: result.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while fetching a dao invite', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  deleteInvite = async (req: Request, res: Response) => {
    try {
      const inviteId = req.params.inviteId;
      const result = await axios.delete(`${process.env.SERVICE_DAO}/daoinvite/delete/${inviteId}`);
      return res.status(200).send({
        message: 'DAO invite deleted successfully',
        data: result.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while deleting a dao invite', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getDashboardByShareLink = async (req: Request, res: Response) => {
    try {
      const twitter: string = req.params.twitter;
      const twitterResult = await axios.get(`${process.env.SERVICE_TWITTER}/twitter/byusername/${twitter}`);

      const daoId: string = twitterResult.data.data._id;
      const result = await axios.get(`${process.env.SERVICE_DASHBOARD}/dashboard/list/${daoId}`);
      res.status(200).send({
        message: 'Dashboard list successfully', data: {
          "dao_id": daoId,
          "dashboard_id": result.data.dashboards[0].dashboard_id
        }
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while fetching a dao invite dashboard', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  }
}
