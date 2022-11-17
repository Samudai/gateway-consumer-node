import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess } from '../../helper/SuccessHandler';
import { FavouriteJob } from './utils/types';

export class JobsFavouriteController {
    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const favourtie: FavouriteJob = req.body.favourtie;
            const result = await axios.post(`${process.env.SERVICE_JOB}/favourite/create`, {
                favourtie,
            });
            next(new CreateSuccess(result, 'FAVOURITE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a favourite'));
        }
    };

    getFavouriteForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/favourite/bymemberid/${req.params.memberId}`);
            next(new FetchSuccess(result, 'FAVOURITE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while retrieving a favourite'));
        }
    };

    deleteFavourite = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_JOB}/favourite/delete/${req.params.favouriteId}`);
            next(new DeleteSuccess(result, 'FAVOURITE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting a favourite'));
        }
    };

    getCountForJob = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/favourite/countbyjob/${req.params.jobId}`);
            next(new FetchSuccess(result, 'FAVOURITE COUNT'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while retrieving a favourite count'));
        }
    };
}
