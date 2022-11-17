import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UniversalSuccess } from '../../helper/SuccessHandler';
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
            next(new CreateSuccess(result, 'SUBMISSION'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a submission'));
        }
    };

    getSubmissionById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/submission/${req.params.submissionId}`);
            next(new FetchSuccess(result, 'SUBMISSIONS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while retrieving submissions'));
        }
    };

    getSubmissionsByBounty = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/submission/list/${req.params.bountyId}`);
            next(new FetchSuccess(result, 'SUBMISSIONS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while retrieving submissions'));
        }
    };

    getSubmissionsByMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/submission/bymemberid/${req.params.memberId}`);
            next(new FetchSuccess(result, 'SUBMISSIONS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while retrieving submissions'));
        }
    };

    getSubmissionsByClan = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/submission/byclanid/${req.params.clanId}`);
            next(new FetchSuccess(result, 'SUBMISSIONS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while retrieving submissions'));
        }
    };

    reviewSubmission = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const submission: Submission = req.body.submission;
            const result = await axios.post(`${process.env.SERVICE_JOB}/submission/review`, {
                submission,
            });
            next(new UniversalSuccess(result.data, 'SUBMISSION REVIEWED'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while reviewing a submission'));
        }
    };

    deleteSubmission = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(
                `${process.env.SERVICE_JOB}/submission/delete/${req.params.submissionId}`
            );
            next(new DeleteSuccess(result, 'SUBMISSION'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting a submission'));
        }
    };
}
