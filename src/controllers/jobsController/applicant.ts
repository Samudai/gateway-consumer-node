import { Response, Request } from 'express';
import axios from 'axios';
import { Applicant } from '../../utils/types';
import { ApplicantType } from '../../utils/enums';

export class ApplicantController {
  createApplicant = async (req: Request, res: Response) => {
    try {
      const applicant: Applicant = req.body.applicant;
      const type: ApplicantType = req.body.type;
      const result = await axios.post(`${process.env.SERVICE_JOB}/applicant/create`, {
        applicant: applicant,
        type: type,
      });
      res.status(201).send({ message: 'Applicant Created Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while creating an applicant', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getApplicant = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_JOB}/applicant/get/${req.params.applicantId}`);
      res.status(200).send({ message: 'Applicant Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving applicants', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getApplicantsList = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_JOB}/applicant/list/${req.params.jobId}`);
      res.status(200).send({ message: 'Applicants Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving applicants', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getApplicantsListForMember = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_JOB}/applicant/bymemberid/${req.params.memberId}`);
      res.status(200).send({ message: 'Applicants Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving applicants', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getApplicantsListForClan = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_JOB}/applicant/byclanid/${req.params.clanId}`);
      res.status(200).send({ message: 'Applicants Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving applicants', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  updateApplicant = async (req: Request, res: Response) => {
    try {
      const applicant: Applicant = req.body.applicant;
      const type: ApplicantType = req.body.type;
      const result = await axios.put(`${process.env.SERVICE_JOB}/applicant/update`, {
        applicant: applicant,
        type: type,
      });
      res.status(200).send({ message: 'Applicant Updated Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while updating an applicant', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };
  deleteApplicant = async (req: Request, res: Response) => {
    try {
      const result = await axios.delete(`${process.env.SERVICE_JOB}/applicant/delete/${req.params.applicantId}`);
      res.status(200).send({ message: 'Applicant Deleted Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res.status(err.response.status).send({
          message: 'Something went wrong while deleting an applicant',
          error: err.response.data,
        });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };
}
