import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess } from '../../helper/SuccessHandler';
import { Collaboration } from './utils/types';

export class DAOCollaborationController {
    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const collaboration: Collaboration = req.body.collaboration;
            const result = await axios.post(`${process.env.SERVICE_DAO}/collaboration/create`, {
                collaboration: collaboration,
            });
            next(new CreateSuccess(result, 'DAO COLLABORATION'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a dao collaboration'));
        }
    };

    listForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/collaboration/list/${daoId}`);
            next(new FetchSuccess(result, 'DAO COLLABORATION'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a dao collaboration'));
        }
    };

    deleteCollaboration = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const collaborationId = req.params.collaborationId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/collaboration/delete/${collaborationId}`);
            next(new DeleteSuccess(result, 'DAO COLLABORATION'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting a dao collaboration'));
        }
    };
}
