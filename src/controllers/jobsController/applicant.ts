import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { ApplicantType } from './utils/enums';
import { Applicant } from './utils/types';

export class ApplicantController {
    /**
     * A type
     * @typedef {object} createApp
     * @property {Applicant} applicant.required - The applicant
     * @property {ApplicantType} type.required - The type
     */

    /**
     * POST /api/applicant/create
     * @summary createForm
     * @tags applicant
     * @security BasicAuth
     * @param {createApp} request.body.required
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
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

    /**
     * GET /api/applicant/get/{applicantId}
     * @summary getApplicant
     * @tags applicant
     * @security BasicAuth
     * @param {string} applicantId.path - Enter a applicantId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getApplicant = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/applicant/${req.params.applicantId}`);
            return new FetchSuccess(res, 'APPLICANT', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving applicants'));
        }
    };

    /**
     * GET /api/applicant/list/{jobId}
     * @summary getApplicantsList
     * @tags applicant
     * @security BasicAuth
     * @param {string} jobId.path - Enter a jobId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getApplicantsList = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/applicant/list/${req.params.jobId}`);
            return new FetchSuccess(res, 'APPLICANT', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving applicants'));
        }
    };

    /**
     * GET /api/applicant/list/member/{memberId}
     * @summary getApplicantsListForMember
     * @tags applicant
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getApplicantsListForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/applicant/bymember/${req.params.memberId}`);
            return new FetchSuccess(res, 'APPLICANT', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving applicants'));
        }
    };

    /**
     * GET /api/applicant/list/clan/{clanId}
     * @summary getApplicantsListForClan
     * @tags applicant
     * @security BasicAuth
     * @param {string} clanId.path - Enter a clanId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getApplicantsListForClan = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/applicant/byclan/${req.params.clanId}`);
            return new FetchSuccess(res, 'APPLICANT', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving applicants'));
        }
    };

    /**
     * POST /api/applicant/update
     * @summary updateApplicant
     * @tags applicant
     * @security BasicAuth
     * @param {createApp} request.body.required
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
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

    /**
     * DELETE /api/applicant/delete/{applicantId}
     * @summary deleteApplicant
     * @tags applicant
     * @security BasicAuth
     * @param {string} applicantId.path - Enter a applicantId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteApplicant = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_JOB}/applicant/delete/${req.params.applicantId}`);
            return new DeleteSuccess(res, 'APPLICANT', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting an applicant'));
        }
    };
}
