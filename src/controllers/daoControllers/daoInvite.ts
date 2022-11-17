import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../helper/SuccessHandler';
import { DAOInvite } from './utils/types';

export class DAOInviteController {
    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const invite: DAOInvite = req.body.invite;
            const result = await axios.post(`${process.env.SERVICE_DAO}/daoinvite/create`, {
                invite: invite,
            });
            next(new CreateSuccess(result, 'DAO INVITE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a dao invite'));
        }
    };
    update = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const invite: DAOInvite = req.body.invite;
            const result = await axios.put(`${process.env.SERVICE_DAO}/daoinvite/update`, {
                invite: invite,
            });
            next(new UpdateSuccess(result, 'DAO INVITE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong updating a dao invite'));
        }
    };
    getInviteForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/daoinvite/list/${daoId}`);

            next(new FetchSuccess(result, 'DAO INVITE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a dao invite'));
        }
    };

    getByReceiverId = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const receiverId = req.params.receiverId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/daoinvite/list/byreceiverid/${receiverId}`);

            next(new CreateSuccess(result, 'DAO INVITE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a dao invite'));
        }
    };

    deleteInvite = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const inviteId = req.params.inviteId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/daoinvite/delete/${inviteId}`);

            next(new DeleteSuccess(result, 'DAO INVITE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting a dao invite'));
        }
    };

    getDashboardByShareLink = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const twitter: string = req.params.twitter;
            const twitterResult = await axios.get(`${process.env.SERVICE_TWITTER}/twitter/byusername/${twitter}`);

            const daoId: string = twitterResult.data.data._id;
            const result = await axios.get(`${process.env.SERVICE_DASHBOARD}/dashboard/list/${daoId}`);
            res.status(200).send({
                message: 'Dashboard list successfully',
                data: {
                    dao_id: daoId,
                    dashboard_id: result.data.dashboards[0].dashboard_id,
                },
            });
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a dao invite dashboard'));
        }
    };
}
