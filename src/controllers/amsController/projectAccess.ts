import { Request, Response } from 'express';
import axios from 'axios';

export class ProjectAccessController {
  createProjectAccess = async (req: Request, res: Response) => {
    try {
      const projectAccess = req.body.projectAccess;
      const result = await axios.post(`${process.env.SERVICE_AMS}/projectaccess/create`, {
        projectAccess,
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
      const result = await axios.get(`${process.env.SERVICE_AMS}/projectaccess/get/${projectId}`);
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

  updateProjectAccess = async (req: Request, res: Response) => {
    try {
      const projectAccess = req.body.projectAccess;
      const result = await axios.put(`${process.env.SERVICE_AMS}/projectaccess/update/${projectAccess.project_id}`, {
        projectAccess,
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
      const result = await axios.delete(`${process.env.SERVICE_AMS}/projectaccess/delete/${projectId}`);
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
