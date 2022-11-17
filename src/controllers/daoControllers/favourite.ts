import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess } from '../../helper/SuccessHandler';
import { FavouriteDAO } from './utils/types';

export class DAOFavouriteController {
    createFavourite = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const favouriteDAO: FavouriteDAO = req.body.favouriteDAO;
            const result = await axios.post(`${process.env.SERVICE_DAO}/favourite/create`, {
                favourite: favouriteDAO,
            });
            next(new CreateSuccess(result, 'FAVOURITE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a favourite'));
        }
    };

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
            next(new FetchSuccess(result, 'FAVOURITE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a favourite'));
        }
    };

    deleteFavourite = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const favouriteId = req.params.favouriteId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/favourite/delete/${favouriteId}`);
            next(new DeleteSuccess(result, 'FAVOIRITE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting a favourite'));
        }
    };

    countFavouriteForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/favourite/countbydao/${daoId}`);
            return res.status(200).send({
                message: 'Favourite count fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while fetching a favourite count',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
