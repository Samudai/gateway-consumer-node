import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess } from '../../helper/SuccessHandler';
import { JobFile } from './utils/types';

export class JobFileController {
    createJobFile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const job_file: JobFile = req.body.jobFile;
            const result = await axios.post(`${process.env.SERVICE_JOB}/jobfile/create`, {
                job_file: job_file,
            });
            next(new CreateSuccess(result, 'JOB FILE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a job file'));
        }
    };

    getJobFiles = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/jobfile/list/${req.params.jobId}`);
            next(new FetchSuccess(result, 'JOB FILES'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while retrieving job files'));
        }
    };

    deleteFile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_JOB}/jobfile/${req.params.fileId}`);
            next(new DeleteSuccess(result, 'JOB FILE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting a job file'));
        }
    };
}
