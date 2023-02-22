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

    deleteJob = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_JOB}/job/delete/${req.params.jobId}`);
            return new DeleteSuccess(res, 'OPPORTUNITY', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting an opportunity'));
        }
    };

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
