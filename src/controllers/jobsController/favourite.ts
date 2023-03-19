import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess } from '../../lib/helper/Responsehandler';
import { FavouriteJob } from './utils/types';

export class JobsFavouriteController {
    /**
     * POST /api/favourite/create
     * @summary create
     * @tags favourite
     * @security BasicAuth
     * @param {FavouriteJob} request.body.required
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const favourtie: FavouriteJob = req.body.favourtie;
            const result = await axios.post(`${process.env.SERVICE_JOB}/favourite/create`, {
                favourtie,
            });
            return new CreateSuccess(res, 'FAVOURITE', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a favourite'));
        }
    };

    /**
     * GET /api/favourite/get/member/{memberId}
     * @summary getFavouriteForMember
     * @tags bounty
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @param {string} page.query.required - Enter a page no.
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getFavouriteForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 10;
            const offset = (parseInt(page) - 1) * limit;
            const result = await axios.post(`${process.env.SERVICE_JOB}/favourite/bymember/${req.params.memberId}`, {
                limit: limit,
                offset: offset,
            });
            return new FetchSuccess(res, 'Favourite', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving a favourite'));
        }
    };

    /**
     * DELETE /api/favourite/delete/{favouriteId}
     * @summary deleteFavourite
     * @tags favourite
     * @security BasicAuth
     * @param {string} favouriteId.path - Enter a favouriteId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteFavourite = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_JOB}/favourite/delete/${req.params.favouriteId}`);
            return new DeleteSuccess(res, 'Favourite', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a favourite'));
        }
    };

    /**
     * GET /api/favourite/get/count/{jobId}
     * @summary getCountForJob
     * @tags favourite
     * @security BasicAuth
     * @param {string} jobId.path - Enter a jobId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getCountForJob = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/favourite/countbyjob/${req.params.jobId}`);
            return new FetchSuccess(res, 'Favourite count', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving a favourite count'));
        }
    };
}
