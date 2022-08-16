import { Response, Request } from 'express';
import axios from 'axios';
import { Tokengating } from '../../utils/types';

export class TokenGatingController {
  create = async (req: Request, res: Response) => {
    try {
      const token: Tokengating = req.body.token;
      const result = await axios.post(`${process.env.SERVICE_DAO}/tokengating/create`, {
        token: token,
      });
      return res.status(201).send({
        message: 'Token Gating created successfully',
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

  getTokenGating = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_DAO}/tokengating/bydaoid/${req.params.daoId}`);
      return res.status(200).send({
        message: 'Token Gating retrieved successfully',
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
      const token: Tokengating = req.body.token;
      const result = await axios.put(`${process.env.SERVICE_DAO}/tokengating/update`, {
        token: token,
      });
      return res.status(200).send({
        message: 'Token Gating updated successfully',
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
      const result = await axios.delete(`${process.env.SERVICE_DAO}/tokengating/delete/${req.params.tokengatingid}`);
      return res.status(200).send({
        message: 'Token Gating deleted successfully',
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
