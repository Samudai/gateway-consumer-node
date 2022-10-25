import axios from 'axios';
import { Request, Response } from 'express';
import { JobFile } from './utils/types';

export class JobFileController {
  createJobFile = async (req: Request, res: Response) => {
    try {
      const job_file: JobFile = req.body.jobFile;
      const result = await axios.post(`${process.env.SERVICE_JOB}/jobfile/create`, {
        job_file: job_file,
      });
      res.status(201).send({ message: 'Job File Created Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while creating a job file', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getJobFiles = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_JOB}/jobfile/list/${req.params.jobId}`);
      res.status(200).send({ message: 'Job Files Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving job files', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  deleteFile = async (req: Request, res: Response) => {
    try {
      const result = await axios.delete(`${process.env.SERVICE_JOB}/jobfile/${req.params.fileId}`);
      res.status(200).send({ message: 'Job File Deleted Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while deleting a job file', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };
}
