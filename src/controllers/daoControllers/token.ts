import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../helper/SuccessHandler';
import { Token } from './utils/types';

export class DAOTokenController {
    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const token: Token = req.body.token;
            const result = await axios.post(`${process.env.SERVICE_DAO}/token/create`, {
                token: token,
            });
            next(new CreateSuccess(result, 'TOKEN'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a Token'));
        }
    };

    getToken = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_DAO}/token/bydaoid/${req.params.daoId}`);
            next(new FetchSuccess(result, 'TOKEN'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while retrieving a Token'));
        }
    };

    update = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const token: Token = req.body.token;
            const result = await axios.put(`${process.env.SERVICE_DAO}/token/update`, {
                token: token,
            });
            next(new UpdateSuccess(result, 'TOKEN'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating token'));
        }
    };

    delete = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_DAO}/token/delete/${req.params.tokenId}`);
            next(new DeleteSuccess(result, 'TOKEN'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting token'));
        }
    };
}
