import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { JobFilter, Opportunity } from './utils/types';

export class JobsController {
    createJob = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const opportunity: Opportunity = req.body.opportunity;
            const result = await axios.post(`${process.env.SERVICE_JOB}/job/create`, {
                opportunity: opportunity,
            });
            new CreateSuccess(res, 'OPPORTUNITY', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while creating an opportunity'));
        }
    };

    updateJob = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const opportunity: Opportunity = req.body.opportunity;
            const result = await axios.post(`${process.env.SERVICE_JOB}/job/update`, {
                opportunity: opportunity,
            });
            new UpdateSuccess(res, 'OPPORTUNITY', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while updating an opportunity'));
        }
    };

    getJob = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/job/${req.params.jobId}`);
            new FetchSuccess(res, 'OPPORTUNITY', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while retrieving an opportunity'));
        }
    };

    getJobCreatedByMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/job/createdby/${req.params.memberId}`);
            new FetchSuccess(res, 'OPPORTUNITIES', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while retrieving opportunities'));
        }
    };

    getJobsForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 10;
            const offset = (parseInt(page) - 1) * limit;
            const result = await axios.post(`${process.env.SERVICE_JOB}/job/list/${req.params.daoId}`, {
                limit: limit,
                offset: offset,
            });
            new FetchSuccess(res, 'OPPORTUNITIES', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while retrieving opportunities'));
        }
    };

    getPublicJobs = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 10;
            const offset = (parseInt(page) - 1) * limit;
            const result = await axios.post(`${process.env.SERVICE_JOB}/job/list/public`, {
                limit: limit,
                offset: offset,
            });
            new FetchSuccess(res, 'OPPORTUNITIES', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while retrieving opportunities'));
        }
    };

    deleteJob = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_JOB}/job/delete/${req.params.jobId}`);
            new DeleteSuccess(res, 'OPPORTUNITY', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while deleting an opportunity'));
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
            new FetchSuccess(res, 'JOBS', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while retrieving Jobs'));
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
            new FetchSuccess(res, 'JOBS', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while retrieving Jobs'));
        }
    };
}
