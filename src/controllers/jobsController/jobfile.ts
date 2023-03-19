import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess } from '../../lib/helper/Responsehandler';
import { JobFile } from './utils/types';

export class JobFileController {
    /**
     * POST /api/jobsFile/create
     * @summary createJobFile
     * @tags jobsFile
     * @security BasicAuth
     * @param {JobFile} request.body.required
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createJobFile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const job_file: JobFile = req.body.jobFile;
            const result = await axios.post(`${process.env.SERVICE_JOB}/jobfile/create`, {
                job_file: job_file,
            });
            return new CreateSuccess(res, 'Job File', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a job file'));
        }
    };

    /**
     * GET /api/jobsFile/get/{jobId}
     * @summary getJobFiles
     * @tags jobsFile
     * @security BasicAuth
     * @param {string} jobId.path - Enter a jobId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getJobFiles = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/jobfile/list/${req.params.jobId}`);
            return new FetchSuccess(res, 'Job Files', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving job files'));
        }
    };

    /**
     * DELETE /api/jobsFile/delete/{fileId}
     * @summary deleteFile
     * @tags jobsFile
     * @security BasicAuth
     * @param {string} fileId.path - Enter a fileId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteFile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_JOB}/jobfile/${req.params.fileId}`);
            return new DeleteSuccess(res, 'Job File', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a job file'));
        }
    };
}
