import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../helper/SuccessHandler';
import { DAOSocial } from './utils/types';

export class DAOSocialController {
    createSocial = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoSocial: DAOSocial[] = req.body.daoSocial;
            const result = await axios.post(`${process.env.SERVICE_DAO}/social/create`, {
                social: daoSocial,
            });
            next(new CreateSuccess(result, 'DAO SOCIAL'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating DAO social'));
        }
    };

    getSocial = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/social/list/${daoId}`);
            next(new FetchSuccess(result, 'DAO SOCIAL'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching DAO social'));
        }
    };

    updateSocial = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoSocial: DAOSocial[] = req.body.daoSocial;
            const result = await axios.post(`${process.env.SERVICE_DAO}/social/update`, {
                social: daoSocial,
            });
            next(new UpdateSuccess(result, 'DAO SOCIAL'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating DAO social'));
        }
    };

    deleteSocial = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const socialId = req.params.socialId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/social/delete/${daoId}/${socialId}`);
            next(new DeleteSuccess(result, 'DAO SOCIAL'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting DAO social'));
        }
    };
}
