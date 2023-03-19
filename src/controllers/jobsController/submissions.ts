import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UniversalSuccess } from '../../lib/helper/Responsehandler';
import { ApplicantType } from './utils/enums';
import { Submission } from './utils/types';

export class SubmissionController {
    /**
     * A type
     * @typedef {object} createSub
     * @property {Submission} submission.required - The submission
     * @property {ApplicantType} type.required - The type
     */

    /**
     * POST /api/submission/create
     * @summary create
     * @tags submission
     * @security BasicAuth
     * @param {createSub} request.body.required - createSub type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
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

    /**
     * GET /api/submission/get/{submissionId}
     * @summary getSubmissionById
     * @tags submission
     * @security BasicAuth
     * @param {string} submissionId.path - Enter a submissionId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getSubmissionById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/submission/${req.params.submissionId}`);
            return new FetchSuccess(res, 'SUBMISSIONS', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving submissions'));
        }
    };

    /**
     * GET /api/submission/list/bounty/{bountyId}
     * @summary getSubmissionsByBounty
     * @tags submission
     * @security BasicAuth
     * @param {string} bountyId.path - Enter a bountyId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getSubmissionsByBounty = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/submission/list/${req.params.bountyId}`);
            return new FetchSuccess(res, 'SUBMISSIONS', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving submissions'));
        }
    };

    /**
     * GET /api/submission/list/member/{memberId}
     * @summary getSubmissionsByMember
     * @tags submission
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getSubmissionsByMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/submission/bymember/${req.params.memberId}`);
            return new FetchSuccess(res, 'SUBMISSIONS', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving submissions'));
        }
    };

    /**
     * GET /api/submission/list/clan/{clanId}
     * @summary getSubmissionsByClan
     * @tags submission
     * @security BasicAuth
     * @param {string} clanId.path - Enter a clanId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getSubmissionsByClan = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/submission/byclan/${req.params.clanId}`);
            return new FetchSuccess(res, 'SUBMISSIONS', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving submissions'));
        }
    };

    /**
     * POST /api/submission/review
     * @summary reviewSubmission
     * @tags submission
     * @security BasicAuth
     * @param {Submission} request.body.required - Submission type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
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

    /**
     * DELETE /api/submission/delete/{submissionId}
     * @summary deleteSubmission
     * @tags submission
     * @security BasicAuth
     * @param {string} submissionId.path - Enter a submissionId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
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
