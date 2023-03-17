import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { Token } from './utils/types';

export class DAOTokenController {
    /**
     * POST /api/dao/token/create
     * @summary create
     * @tags dao
     * @security BasicAuth
     * @param {Token} request.body.required - Token type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const token: Token = req.body.token;
            const result = await axios.post(`${process.env.SERVICE_DAO}/token/create`, {
                token: token,
            });
            return new CreateSuccess(res, 'TOKEN', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a Token'));
        }
    };

    /**
     * GET /api/dao/token/get/{daoId}
     * @summary getToken
     * @tags dao
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getToken = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_DAO}/token/bydaoid/${req.params.daoId}`);
            return new FetchSuccess(res, 'TOKEN', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving a Token'));
        }
    };

    /**
     * POST /api/dao/token/update
     * @summary update
     * @tags dao
     * @security BasicAuth
     * @param {Token} request.body.required - Token type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    update = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const token: Token = req.body.token;
            const result = await axios.put(`${process.env.SERVICE_DAO}/token/update`, {
                token: token,
            });
            return new UpdateSuccess(res, 'TOKEN', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating token'));
        }
    };

    /**
     * DELETE /api/dao/token/delete/{tokenId}
     * @summary delete
     * @tags dao
     * @security BasicAuth
     * @param {string} tokenId.path - Enter a tokenId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    delete = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_DAO}/token/delete/${req.params.tokenId}`);
            return new DeleteSuccess(res, 'TOKEN', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting token'));
        }
    };
}
