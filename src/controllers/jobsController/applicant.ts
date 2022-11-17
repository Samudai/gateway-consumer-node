import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../helper/SuccessHandler';
import { ApplicantType } from './utils/enums';
import { Applicant } from './utils/types';

export class ApplicantController {
    createApplicant = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const applicant: Applicant = req.body.applicant;
            const type: ApplicantType = req.body.type;
            const result = await axios.post(`${process.env.SERVICE_JOB}/applicant/create`, {
                applicant: applicant,
                type: type,
            });
            next(new CreateSuccess(result, 'APPLICANT'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating an applicant'));
        }
    };

    getApplicant = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/applicant/get/${req.params.applicantId}`);
            next(new FetchSuccess(result, 'APPLICANT'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while retrieving applicants'));
        }
    };

    getApplicantsList = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/applicant/list/${req.params.jobId}`);
            next(new FetchSuccess(result, 'APPLICANT'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while retrieving applicants'));
        }
    };

    getApplicantsListForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/applicant/bymemberid/${req.params.memberId}`);
            next(new FetchSuccess(result, 'APPLICANT'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while retrieving applicants'));
        }
    };

    getApplicantsListForClan = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/applicant/byclanid/${req.params.clanId}`);
            next(new FetchSuccess(result, 'APPLICANT'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while retrieving applicants'));
        }
    };

    updateApplicant = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const applicant: Applicant = req.body.applicant;
            const type: ApplicantType = req.body.type;
            const result = await axios.put(`${process.env.SERVICE_JOB}/applicant/update`, {
                applicant: applicant,
                type: type,
            });
            next(new UpdateSuccess(result, 'APPLICANT'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating an applicant'));
        }
    };
    deleteApplicant = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_JOB}/applicant/delete/${req.params.applicantId}`);
            next(new DeleteSuccess(result, 'APPLICANT'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting an applicant'));
        }
    };
}
