import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UniversalSuccess } from '../../lib/helper/Responsehandler';
import { ApplicantType } from './utils/enums';
import { Submission } from './utils/types';

export class SubmissionController {
    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const submission: Submission = req.body.submission;
            const type: ApplicantType = req.body.type;
            const result = await axios.post(`${process.env.SERVICE_JOB}/submission/create`, {
                submission: submission,
                type: type,
            });
            return new CreateSuccess(res, 'SUBMISSION', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a submission'));
        }
    };

    getSubmissionById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/submission/${req.params.submissionId}`);
            return new FetchSuccess(res, 'SUBMISSIONS', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving submissions'));
        }
    };

    getSubmissionsByBounty = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/submission/list/${req.params.bountyId}`);
            return new FetchSuccess(res, 'SUBMISSIONS', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving submissions'));
        }
    };

    getSubmissionsByMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/submission/bymember/${req.params.memberId}`);
            return new FetchSuccess(res, 'SUBMISSIONS', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving submissions'));
        }
    };

    getSubmissionsByClan = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/submission/byclan/${req.params.clanId}`);
            return new FetchSuccess(res, 'SUBMISSIONS', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving submissions'));
        }
    };

    reviewSubmission = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const submission: Submission = req.body.submission;
            const result = await axios.post(`${process.env.SERVICE_JOB}/submission/review`, {
                submission,
            });
            return new UniversalSuccess(res, 'SUBMISSION REVIEWED', result.data);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while reviewing a submission'));
        }
    };

    deleteSubmission = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(
                `${process.env.SERVICE_JOB}/submission/delete/${req.params.submissionId}`
            );
            return new DeleteSuccess(res, 'SUBMISSION', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a submission'));
        }
    };
}
