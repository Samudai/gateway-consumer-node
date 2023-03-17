import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess } from '../../lib/helper/Responsehandler';
import { FavouriteDAO } from './utils/types';

export class DAOFavouriteController {
    /**
     * POST /api/dao/favourites/create
     * @summary createFavourite
     * @tags dao
     * @security BasicAuth
     * @param {FavouriteDAO} request.body.required - FavouriteDAO type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createFavourite = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const favouriteDAO: FavouriteDAO = req.body.favouriteDAO;
            const result = await axios.post(`${process.env.SERVICE_DAO}/favourite/create`, {
                favourite: favouriteDAO,
            });
            return new CreateSuccess(res, 'Favourite', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a favourite'));
        }
    };

    /**
     * GET /api/dao/favourites/get/{memberId}
     * @summary getFavourite
     * @tags dao
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @param {string} page.query.required  - Enter a page number
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getFavourite = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id = req.params.memberId;
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 10;
            const offset = (parseInt(page) - 1) * limit;
            const result = await axios.post(`${process.env.SERVICE_DAO}/favourite/bymemberid/${member_id}`, {
                limit,
                offset,
            });
            return new FetchSuccess(res, 'Favourite', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a favourite'));
        }
    };

    /**
     * DELETE /api/dao/favourites/delete/{favouriteId}
     * @summary deleteFavourite
     * @tags dao
     * @security BasicAuth
     * @param {string} favouriteId.path - Enter a favouriteId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteFavourite = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const favouriteId = req.params.favouriteId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/favourite/delete/${favouriteId}`);
            return new DeleteSuccess(res, 'Favourite', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a favourite'));
        }
    };

    /**
     * GET /api/dao/favourites/countfordao/{daoId}
     * @summary countFavouriteForDAO
     * @tags dao
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    countFavouriteForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/favourite/countbydao/${daoId}`);
            return new FetchSuccess(res, 'Favourite Count', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching favourite count'));
        }
    };
}
