import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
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
            new CreateSuccess(res, 'APPLICANT', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while creating an applicant'));
        }
    };

    getApplicant = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/applicant/get/${req.params.applicantId}`);
            new FetchSuccess(res, 'APPLICANT', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while retrieving applicants'));
        }
    };

    getApplicantsList = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/applicant/list/${req.params.jobId}`);
            new FetchSuccess(res, 'APPLICANT', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while retrieving applicants'));
        }
    };

    getApplicantsListForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/applicant/bymemberid/${req.params.memberId}`);
            new FetchSuccess(res, 'APPLICANT', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while retrieving applicants'));
        }
    };

    getApplicantsListForClan = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/applicant/byclanid/${req.params.clanId}`);
            new FetchSuccess(res, 'APPLICANT', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while retrieving applicants'));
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
            new UpdateSuccess(res, 'APPLICANT', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while updating an applicant'));
        }
    };
    deleteApplicant = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_JOB}/applicant/delete/${req.params.applicantId}`);
            new DeleteSuccess(res, 'APPLICANT', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while deleting an applicant'));
        }
    };
}
