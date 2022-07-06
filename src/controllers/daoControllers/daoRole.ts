import { Request, Response } from 'express';
import axios from 'axios';
import { DAORole } from '../../utils/types';

export class DAORoleController {
  createDaoRole = async (req: Request, res: Response) => {
    try {
      const {daoId, daoRoles} = req.body;

      const result = await axios.post(`${process.env.SERVICE_DAO}/role/create`, {
        daoId: daoId,
        roles: daoRoles,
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
  };

  getDaoRole = async (req: Request, res: Response) => {
    try {
      const daoId = req.params.daoId;
      const result = await axios.get(`${process.env.SERVICE_DAO}/role/list/${daoId}`);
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
  };

  deleteRole = async (req: Request, res: Response) => {
    try {
      const daoId = req.params.daoId;
      const roleId = req.params.roleId;
      const result = await axios.delete(`${process.env.SERVICE_DAO}/role/delete/${daoId}/${roleId}`);
      return res.status(200).send({
        message: 'DAO deleted successfully',
        data: result.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while deleting a dao', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };
}
