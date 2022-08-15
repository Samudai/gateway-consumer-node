import { Response, Request } from 'express';
import axios from 'axios';
import { Submission } from '../../utils/types';
import { ApplicantType } from '../../utils/enums';

export class SubmissionController {
  create = async (req: Request, res: Response) => {
    try {
      const submission: Submission = req.body.submission;
      const type: ApplicantType = req.body.type;
      const result = await axios.post(`${process.env.SERVICE_JOB}/submission/create`, {
        submission: submission,
        type: type,
      });
      res.status(201).send({ message: 'Submission Created Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while creating a submission', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getSubmissionById = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_JOB}/submission/${req.params.submissionId}`);
      res.status(200).send({ message: 'Submission Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving submissions', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getSubmissionsByBounty = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_JOB}/submission/list/${req.params.bountyId}`);
      res.status(200).send({ message: 'Submissions Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving submissions', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getSubmissionsByMember = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_JOB}/submission/bymemberid/${req.params.memberId}`);
      res.status(200).send({ message: 'Submissions Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving submissions', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getSubmissionsByClan = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_JOB}/submission/byclanid/${req.params.clanId}`);
      res.status(200).send({ message: 'Submissions Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving submissions', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  reviewSubmission = async (req: Request, res: Response) => {
    try {
      const submission: Submission = req.body.submission;
      const result = await axios.post(`${process.env.SERVICE_JOB}/submission/review`, {
        submission,
      });
      res.status(200).send({ message: 'Submission Reviewed Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while reviewing a submission', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  deleteSubmission = async (req: Request, res: Response) => {
    try {
      const result = await axios.delete(`${process.env.SERVICE_JOB}/submission/delete/${req.params.submissionId}`);
      res.status(200).send({ message: 'Submission Deleted Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while deleting a submission', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };
}
