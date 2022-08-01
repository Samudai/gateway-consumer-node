import axios from 'axios';
import { Request, Response } from 'express';
import { ProjectAccess } from '../../utils/types';

export class ProjectAccessController {
  createProjectAccess = async (req: Request, res: Response) => {
    try {
      const projectAccess: ProjectAccess = req.body.projectAccess;
      const result = await axios.post(`${process.env.SERVICE_PROJECT}/access/create`, {
        access: projectAccess,
      });
      return res.status(201).send({
        message: 'Project access created successfully',
        data: result.data.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while creating a project access', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getProjectAccessForId = async (req: Request, res: Response) => {
    try {
      const projectId = req.params.projectId;
      const result = await axios.get(`${process.env.SERVICE_PROJECT}/access/listbyprojectid/${projectId}`);
      return res.status(200).send({
        message: 'Project access fetched successfully',
        data: result.data.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while fetching a project access', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };


  getProjectAccessForMember = async (req: Request, res: Response) => {
    try {
      const member_id: string = req.body.memberId;
      const project_id: string = req.body.projectId;
      const roles: string[] = req.body.roles;
      const result = await axios.post(`${process.env.SERVICE_PROJECT}/access/bymemberid`, {
        member_id,
        project_id,
        roles,
      });
      return res.status(200).send({
        message: 'Project access fetched successfully',
        data: result.data.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while fetching a project access', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
   }

  updateProjectAccess = async (req: Request, res: Response) => {
    try {
      const access = req.body.access;
      const projectId = req.params.projectId;
      const members = req.body.members;
      const roles = req.body.roles;
      const projectAccess = {
        access,
        project_id: projectId,
        members,
        roles,
      };
      const result = await axios.put(`${process.env.SERVICE_PROJECT}/access/update`, {
        access: projectAccess,
      });
      return res.status(200).send({
        message: 'Project access updated successfully',
        data: result.data.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while updating a project access', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  deleteProjectAccess = async (req: Request, res: Response) => {
    try {
      const projectId = req.params.projectId;
      const result = await axios.delete(`${process.env.SERVICE_PROJECT}/access/delete/${projectId}`);
      return res.status(200).send({
        message: 'Project access deleted successfully',
        data: result.data.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while deleting a project access', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };
}
