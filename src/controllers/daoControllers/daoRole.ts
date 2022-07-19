import { Request, Response } from 'express';
import axios from 'axios';
import { DAORole } from '../../utils/types';

export class DAORoleController {
  createDaoRole = async (req: Request, res: Response) => {
    try {
      const { role } = req.body;

      const result = await axios.post(`${process.env.SERVICE_DAO}/role/create`, {
        role: role,
      });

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

  updateDaoRole = async (req: Request, res: Response) => { 
    try {
      const { role } = req.body;

      const result = await axios.post(`${process.env.SERVICE_DAO}/role/update`, {
        role: role,
      });

      return res.status(200).send({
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
  }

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

  createBulkRole = async (req: Request, res: Response) => {
    try {
      const { dao_id, roles } = req.body;

      const result = await axios.post(`${process.env.SERVICE_DAO}/role/createbulk`, {
        dao_id: dao_id,
        roles: roles,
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
  }
  

  updateRole = async (req: Request, res: Response) => {
    try {
      const { dao_id, roles } = req.body;

      const result = await axios.post(`${process.env.SERVICE_DAO}/role/update`, {
        dao_id: dao_id,
        roles: roles,
      });

      return res.status(200).send({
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
   }

   updateDiscordRole = async (req: Request, res: Response) => { 
    try {
      const { dao_id, roles } = req.body;

      const result = await axios.post(`${process.env.SERVICE_DAO}/role/updatediscord`, {
        dao_id: dao_id,
        roles: roles,
      });

      return res.status(200).send({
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
   }

}
