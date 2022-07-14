import axios from 'axios';
import { Request, Response } from 'express';

export class AccessRoleController {
  createAccessRole = async (req: Request, res: Response) => {
    try {
      const accessRoles = req.body.accessRoles;
      const result = await axios.post(`${process.env.SERVICE_ACCESS}/access/create`, {
        accessRoles,
      });
      return res.status(201).send({
        message: 'Access role created successfully',
        data: result.data.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while creating an access role', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getAccessForGuild = async (req: Request, res: Response) => {
    try {
      const guildId = req.params.guildId;
      const result = await axios.get(`${process.env.SERVICE_ACCESS}/access/getall/${guildId}`);
      return res.status(200).send({
        message: 'Access roles fetched successfully',
        data: result.data.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while fetching access roles', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getAccessRoleById = async (req: Request, res: Response) => {
    try {
      const accessRoleId = req.params.roleId;
      const result = await axios.get(`${process.env.SERVICE_ACCESS}/access/${accessRoleId}`);
      return res.status(200).send({
        message: 'Access role fetched successfully',
        data: result.data.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while fetching an access role', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  updateAccessRole = async (req: Request, res: Response) => {
    try {
      const accessRoles = req.body.accessRoles;
      const result = await axios.post(`${process.env.SERVICE_ACCESS}/access/update/${req.params.guildId}`, {
        accessRoles,
      });
      return res.status(201).send({
        message: 'Access role updated successfully',
        data: result.data.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while updating an access role', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  deleteAccessRole = async (req: Request, res: Response) => {
    try {
      const result = await axios.delete(
        `${process.env.SERVICE_ACCESS}/access/delete/${req.params.guild}/${req.params.roleId}`
      );
      return res.status(200).send({
        message: 'Access role deleted successfully',
        data: result.data.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while deleting an access role', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  deleteAccessForGuild = async (req: Request, res: Response) => {
    try {
      const result = await axios.delete(`${process.env.SERVICE_ACCESS}/access/deleteall/${req.params.guildId}`);
      return res.status(200).send({
        message: 'Access roles deleted successfully',
        data: result.data.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while deleting access roles', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getDiscordRoleForGuild = async (req: Request, res: Response) => {
    try {
      const guildId = req.params.guildId;

      const result = await axios.get(`${process.env.SERVICE_DISCORD}/discord/getroles/${guildId}`);

      res.status(200).json({ message: 'Access retrieved successfully', data: result.data.data });
    } catch (err: any) {
      if (err.response) {
        return res.status(500).send({
          message: 'Error while getting discord roles',
          error: err.response.data,
        });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };
}
