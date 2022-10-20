import { Request, Response } from 'express';
import axios from 'axios';
import { JobFilter, Opportunity } from './utils/types';

export class JobsController {
  createJob = async (req: Request, res: Response) => {
    try {
      const opportunity: Opportunity = req.body.opportunity;
      const result = await axios.post(`${process.env.SERVICE_JOB}/job/create`, {
        opportunity: opportunity,
      });

      res.status(201).send({ message: 'Opportunity Created Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while creating a opportunity', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  updateJob = async (req: Request, res: Response) => {
    try {
      const opportunity: Opportunity = req.body.opportunity;
      const result = await axios.post(`${process.env.SERVICE_JOB}/job/update`, {
        opportunity: opportunity,
      });
      res.status(201).send({ message: 'Opportunity Updated Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while updating a opportunity', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getJob = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_JOB}/job/${req.params.jobId}`);
      res.status(200).send({ message: 'Opportunity Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving a opportunity', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getJobCreatedByMember = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_JOB}/job/createdby/${req.params.memberId}`);
      res.status(200).send({ message: 'Opportunities Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving opportunities', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getJobsForDAO = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_JOB}/job/list/${req.params.daoId}`);
      res.status(200).send({ message: 'Opportunities Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving opportunities', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  deleteJob = async (req: Request, res: Response) => {
    try {
      const result = await axios.delete(`${process.env.SERVICE_JOB}/job/delete/${req.params.jobId}`);
      res.status(200).send({ message: 'Opportunity Deleted Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while deleting a opportunity', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  listProjectJobsForMember = async (req: Request, res: Response) => {
    try {
      const user_dao_ids: string[] = req.body.userDAOIds;
      const filter: JobFilter = req.body.filter;
      const result = await axios.post(`${process.env.SERVICE_JOB}/job/listproject`, {
        user_dao_ids: user_dao_ids,
        filter: filter,
      });
      res.status(200).send({ message: 'Jobs Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving Jobs', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  listTaskJobsForMember = async (req: Request, res: Response) => {
    try {
      const user_dao_ids: string[] = req.body.userDAOIds;
      const filter: JobFilter = req.body.filter;
      const result = await axios.post(`${process.env.SERVICE_JOB}/job/listtask`, {
        user_dao_ids: user_dao_ids,
        filter: filter,
      });
      res.status(200).send({ message: 'Jobs Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving Jobs', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };
}
