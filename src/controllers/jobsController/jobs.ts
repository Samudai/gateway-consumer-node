import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { JobFilter, Opportunity } from './utils/types';
import { getAttachmentJobs, getAttachmentJob } from '../../lib/job';

type OpportunityResponse = {
    opportunity: Opportunity[];
};

export class JobsController {
    /**
     * POST /api/jobs/create
     * @summary createJob
     * @tags jobs
     * @security BasicAuth
     * @param {Opportunity} request.body.required
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createJob = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const opportunity: Opportunity = req.body.opportunity;
            const result = await axios.post(`${process.env.SERVICE_JOB}/job/create`, {
                opportunity: opportunity,
            });
            return new CreateSuccess(res, 'OPPORTUNITY', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating an opportunity'));
        }
    };

    /**
     * POST /api/jobs/update
     * @summary updateJob
     * @tags jobs
     * @security BasicAuth
     * @param {Opportunity} request.body.required
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateJob = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const opportunity: Opportunity = req.body.opportunity;
            const result = await axios.post(`${process.env.SERVICE_JOB}/job/update`, {
                opportunity: opportunity,
            });
            return new UpdateSuccess(res, 'OPPORTUNITY', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating an opportunity'));
        }
    };

    /**
     * GET /api/jobs/get/{jobId}
     * @summary getJob
     * @tags jobs
     * @security BasicAuth
     * @param {string} jobId.path - Enter a jobId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getJob = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/job/${req.params.jobId}`);
            if (result.data.opportunity) {
                result.data.opportunity = await getAttachmentJob(result.data.opportunity);
            }
            return new FetchSuccess(res, 'OPPORTUNITY', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving an opportunity'));
        }
    };

    /**
     * GET /api/jobs/getjobsbymember/{memberId}
     * @summary getJobCreatedByMember
     * @tags jobs
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @param {string} page.query.required - Enter a page no.
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getJobCreatedByMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 25;
            const offset = (parseInt(page) - 1) * limit;
            const result = await axios.post(`${process.env.SERVICE_JOB}/job/createdby/${req.params.memberId}`, {
                limit: limit,
                offset: offset,
            });
            if (result.data.opportunities) {
                result.data.opportunities = await getAttachmentJobs(result.data.opportunities);
            }
            return new FetchSuccess(res, 'OPPORTUNITIES', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving opportunities'));
        }
    };

    /**
     * GET /api/jobs/list/{daoId}
     * @summary getJobsForDAO
     * @tags jobs
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @param {string} page.query.required - Enter a page no.
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getJobsForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 25;
            const offset = (parseInt(page) - 1) * limit;
            const result = await axios.post(`${process.env.SERVICE_JOB}/job/list/${req.params.daoId}`, {
                limit: limit,
                offset: offset,
            });
            if (result.data.opportunities) {
                result.data.opportunities = await getAttachmentJobs(result.data.opportunities);
            }
            return new FetchSuccess(res, 'OPPORTUNITIES', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving opportunities'));
        }
    };

    /**
     * GET /api/jobs/publiclist
     * @summary getPublicJobs
     * @tags jobs
     * @security BasicAuth
     * @param {string} page.query.required - Enter a page no.
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getPublicJobs = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 25;
            const offset = (parseInt(page) - 1) * limit;
            const result: any = await axios.post(`${process.env.SERVICE_JOB}/job/publiclist`, {
                limit: limit,
                offset: offset,
            });
            if (result.data.opportunities) {
                result.data.opportunities = await getAttachmentJobs(result.data.opportunities);
            }
            return new FetchSuccess(res, 'OPPORTUNITIES', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving opportunities'));
        }
    };

    /**
     * DELETE /api/jobs/delete/{jobId}
     * @summary deleteJob
     * @tags jobs
     * @security BasicAuth
     * @param {string} jobId.path - Enter a jobId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteJob = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_JOB}/job/delete/${req.params.jobId}`);
            return new DeleteSuccess(res, 'OPPORTUNITY', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting an opportunity'));
        }
    };

    /**
     * A type
     * @typedef {object} listProTas
     * @property {Array<string>} userDAOIds.required - The userDAOIds
     * @property {JobFilter} filter.required - The filter
     */

    /**
     * POST /api/jobs/list/projects/member
     * @summary listProjectJobsForMember
     * @tags jobs
     * @security BasicAuth
     * @param {listProTas} request.body.required
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    listProjectJobsForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const user_dao_ids: string[] = req.body.userDAOIds;
            const filter: JobFilter = req.body.filter;
            const result = await axios.post(`${process.env.SERVICE_JOB}/job/search/project`, {
                user_dao_ids: user_dao_ids,
                filter: filter,
            });
            if (result.data.opportunities) {
                result.data.opportunities = await getAttachmentJobs(result.data.opportunities);
            }
            return new FetchSuccess(res, 'JOBS', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving Jobs'));
        }
    };

    /**
     * POST /api/jobs/list/tasks/member
     * @summary listProjectJobsForMember
     * @tags jobs
     * @security BasicAuth
     * @param {listProTas} request.body.required
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    listTaskJobsForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const user_dao_ids: string[] = req.body.userDAOIds;
            const filter: JobFilter = req.body.filter;
            const result = await axios.post(`${process.env.SERVICE_JOB}/job/search/task`, {
                user_dao_ids: user_dao_ids,
                filter: filter,
            });
            if (result.data.opportunities) {
                result.data.opportunities = await getAttachmentJobs(result.data.opportunities);
            }

            return new FetchSuccess(res, 'JOBS', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving Jobs'));
        }
    };
}
