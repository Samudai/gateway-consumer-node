import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { ConnectionRequest } from './utils/types';

export class MemberConnectionController {
    /**
     * POST /api/member/connection/create
     * @summary createConnection
     * @tags member
     * @security BasicAuth
     * @param {Connection} request.body.required - Connection type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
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

    /**
     * GET /api/member/connection/sender/{memberId}
     * @summary listbySender
     * @tags member
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    listbySender = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/connection/listbysender/${memberId}`);
            return new FetchSuccess(res, 'connection', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a connection'));
        }
    };

    /**
     * GET /api/member/connection/receiver/{memberId}
     * @summary listbyReceiver
     * @tags member
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    listbyReceiver = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/connection/listbyreceiver/${memberId}`);
            return new FetchSuccess(res, 'connection', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a connection'));
        }
    };

    /**
     * GET /api/member/connection/list/{memberId}
     * @summary getConnectionsByMemberId
     * @tags member
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getConnectionsByMemberId = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/connection/list/${memberId}`);
            return new FetchSuccess(res, 'connection', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a connection'));
        }
    };

    /**
     * POST /api/member/connection/update
     * @summary updateConnection
     * @tags member
     * @security BasicAuth
     * @param {ConnectionRequest} request.body.required - ConnectionRequest type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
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

    /**
     * DELETE /api/member/connection/delete/{senderId}/{receiverId}
     * @summary deleteConnection
     * @tags member
     * @security BasicAuth
     * @param {string} senderId.path - Enter a senderId
     * @param {string} receiverId.path - Enter a receiverId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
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

    /**
     * GET /api/member/connection/status/{viewerId}/{memberId}
     * @summary getConnectionStatus
     * @tags member
     * @security BasicAuth
     * @param {string} viewerId.path - Enter a viewerId
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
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
