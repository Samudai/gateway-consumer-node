import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../helper/SuccessHandler';
import { ConnectionRequest } from './utils/types';

export class MemberConnectionController {
    createConnection = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { sender_id, receiver_id, status } = req.body;
            const connection = {
                sender_id: sender_id,
                receiver_id: receiver_id,
                status: status,
            };
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/connection/create`, {
                connection: connection,
            });
            next(new CreateSuccess(result, 'CONNECTION'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a connection'));
        }
    };

    listbySender = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/connection/listbysender/${memberId}`);
            next(new FetchSuccess(result, 'CONNECTION'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a connection'));
        }
    };

    listbyReceiver = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/connection/listbyreceiver/${memberId}`);
            next(new FetchSuccess(result, 'CONNECTION'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a connection'));
        }
    };

    getConnectionsByMemberId = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/connection/list/${memberId}`);
            next(new FetchSuccess(result, 'CONNECTION'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a connection'));
        }
    };

    updateConnection = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const connection: ConnectionRequest = req.body.connection;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/connection/update`, {
                connection: connection,
            });
            next(new UpdateSuccess(result, 'CONNECTION'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating a connection'));
        }
    };

    deleteConnection = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const senderId = req.params.senderId;
            const receiverId = req.params.receiverId;
            const result = await axios.delete(
                `${process.env.SERVICE_MEMBER}/connection/delete/${senderId}/${receiverId}`
            );
            next(new DeleteSuccess(result, 'CONNECTION'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting a connection'));
        }
    };

    getConnectionStatus = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const viewerId = req.params.viewerId;
            const memberId = req.params.memberId;

            const result = await axios.get(`${process.env.SERVICE_MEMBER}/connection/status/${viewerId}/${memberId}`);
            next(new FetchSuccess(result, 'CONNECTION STATUS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a connection'));
        }
    };
}
