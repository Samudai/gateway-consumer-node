import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { ConnectionRequest } from './utils/types';

export class MemberConnectionController {
    createConnection = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const connection = req.body.connection;

            const result = await axios.post(`${process.env.SERVICE_MEMBER}/connection/create`, {
                connection: connection,
            });
            return new CreateSuccess(res, 'connection', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a connection'));
        }
    };

    listbySender = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/connection/listbysender/${memberId}`);
            return new FetchSuccess(res, 'connection', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a connection'));
        }
    };

    listbyReceiver = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/connection/listbyreceiver/${memberId}`);
            return new FetchSuccess(res, 'connection', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a connection'));
        }
    };

    getConnectionsByMemberId = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/connection/list/${memberId}`);
            return new FetchSuccess(res, 'connection', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a connection'));
        }
    };

    updateConnection = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const connection: ConnectionRequest = req.body.connection;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/connection/update`, {
                connection: connection,
            });
            return new UpdateSuccess(res, 'connection', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating a connection'));
        }
    };

    deleteConnection = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const senderId = req.params.senderId;
            const receiverId = req.params.receiverId;
            const result = await axios.delete(
                `${process.env.SERVICE_MEMBER}/connection/delete/${senderId}/${receiverId}`
            );
            return new DeleteSuccess(res, 'connection', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a connection'));
        }
    };

    getConnectionStatus = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const viewerId = req.params.viewerId;
            const memberId = req.params.memberId;

            const result = await axios.get(`${process.env.SERVICE_MEMBER}/connection/status/${viewerId}/${memberId}`);
            return new FetchSuccess(res, 'CONNECTION STATUS', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a connection'));
        }
    };
}
