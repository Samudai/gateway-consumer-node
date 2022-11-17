import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../helper/SuccessHandler';
import { JobFilter, Opportunity } from './utils/types';

export class JobsController {
    createJob = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const opportunity: Opportunity = req.body.opportunity;
            const result = await axios.post(`${process.env.SERVICE_JOB}/job/create`, {
                opportunity: opportunity,
            });
            next(new CreateSuccess(result, 'OPPORTUNITY'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating an opportunity'));
        }
    };

    updateJob = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const opportunity: Opportunity = req.body.opportunity;
            const result = await axios.post(`${process.env.SERVICE_JOB}/job/update`, {
                opportunity: opportunity,
            });
            next(new UpdateSuccess(result, 'OPPORTUNITY'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating an opportunity'));
        }
    };

    getJob = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/job/${req.params.jobId}`);
            next(new FetchSuccess(result, 'OPPORTUNITY'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while retrieving an opportunity'));
        }
    };

    getJobCreatedByMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/job/createdby/${req.params.memberId}`);
            next(new FetchSuccess(result, 'OPPORTUNITIES'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while retrieving opportunities'));
        }
    };

    getJobsForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/job/list/${req.params.daoId}`);
            next(new FetchSuccess(result, 'OPPORTUNITIES'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while retrieving opportunities'));
        }
    };

    deleteJob = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_JOB}/job/delete/${req.params.jobId}`);
            next(new DeleteSuccess(result, 'OPPORTUNITY'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting an opportunity'));
        }
    };

    listProjectJobsForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const user_dao_ids: string[] = req.body.userDAOIds;
            const filter: JobFilter = req.body.filter;
            const result = await axios.post(`${process.env.SERVICE_JOB}/job/listproject`, {
                user_dao_ids: user_dao_ids,
                filter: filter,
            });
            next(new FetchSuccess(result, 'JOBS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while retrieving Jobs'));
        }
    };

    listTaskJobsForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const user_dao_ids: string[] = req.body.userDAOIds;
            const filter: JobFilter = req.body.filter;
            const result = await axios.post(`${process.env.SERVICE_JOB}/job/listtask`, {
                user_dao_ids: user_dao_ids,
                filter: filter,
            });
            next(new FetchSuccess(result, 'JOBS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while retrieving Jobs'));
        }
    };
}
