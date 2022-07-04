import { Request, Response } from 'express';
import axios from 'axios';
import { JobPofile } from '../../utils/types';

export class JobsProfileController {
  createJobProfile = async (req: Request, res: Response) => {
    try {
      const jobProfile: JobPofile = req.body.jobProfile;
      const result = await axios.post(`${process.env.SERVICE_JOB}/profile/create`, {
        jobProfile: jobProfile,
      });
      res.status(201).send({ message: 'Job Profile Created Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while creating a job profile', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getJobProfileList = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_JOB}/profile/list`);
      res.status(200).send({ message: 'Job Profile Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving job profiles', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  deleteJobProfile = async (req: Request, res: Response) => {
    try {
      const result = await axios.delete(`${process.env.SERVICE_JOB}/profile/delete/${req.params.jobProfileId}`);
      res.status(200).send({ message: 'Job Profile Deleted Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while deleting a job profile', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };
}
