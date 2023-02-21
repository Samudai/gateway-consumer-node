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
            return new CreateSuccess(res, 'APPLICANT', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating an applicant'));
        }
    };

    getApplicant = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/applicant/${req.params.applicantId}`);
            return new FetchSuccess(res, 'APPLICANT', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving applicants'));
        }
    };

    getApplicantsList = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/applicant/list/${req.params.jobId}`);
            return new FetchSuccess(res, 'APPLICANT', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving applicants'));
        }
    };

    getApplicantsListForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/applicant/bymember/${req.params.memberId}`);
            return new FetchSuccess(res, 'APPLICANT', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving applicants'));
        }
    };

    getApplicantsListForClan = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/applicant/byclan/${req.params.clanId}`);
            return new FetchSuccess(res, 'APPLICANT', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving applicants'));
        }
    };

    updateApplicant = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const applicant: Applicant = req.body.applicant;
            const type: ApplicantType = req.body.type;
            const result = await axios.post(`${process.env.SERVICE_JOB}/applicant/update`, {
                applicant: applicant,
                type: type,
            });
            return new UpdateSuccess(res, 'APPLICANT', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating an applicant'));
        }
    };
    deleteApplicant = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_JOB}/applicant/delete/${req.params.applicantId}`);
            return new DeleteSuccess(res, 'APPLICANT', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting an applicant'));
        }
    };
}
