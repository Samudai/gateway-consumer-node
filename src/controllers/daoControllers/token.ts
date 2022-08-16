import { Response, Request } from 'express';
import axios from 'axios';
import { Token } from '../../utils/types';

export class DAOTokenController {
  create = async (req: Request, res: Response) => {
    try {
      const token: Token = req.body.token;
      const result = await axios.post(`${process.env.SERVICE_DAO}/token/create`, {
        token: token,
      });
      return res.status(201).send({
        message: 'Token created successfully',
        data: result.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while creating a Token', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getToken = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_DAO}/token/bydaoid/${req.params.daoId}`);
      return res.status(200).send({
        message: 'Token retrieved successfully',
        data: result.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving token', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  update = async (req: Request, res: Response) => {
    try {
      const token: Token = req.body.token;
      const result = await axios.put(`${process.env.SERVICE_DAO}/token/update`, {
        token: token,
      });
      return res.status(200).send({
        message: 'Token updated successfully',
        data: result.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while updating token', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  delete = async (req: Request, res: Response) => {
    try {
      const result = await axios.delete(`${process.env.SERVICE_DAO}/token/delete/${req.params.tokenId}`);
      return res.status(200).send({
        message: 'Token deleted successfully',
        data: result.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while deleting token', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };
}
