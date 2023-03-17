import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess } from '../../lib/helper/Responsehandler';
import { Collaboration } from './utils/types';

export class DAOCollaborationController {
    /**
     * POST /api/dao/collaboration/create
     * @summary create
     * @tags dao
     * @security BasicAuth
     * @param {Collaboration} request.body.required - Collaboration type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const collaboration: Collaboration = req.body.collaboration;
            const result = await axios.post(`${process.env.SERVICE_DAO}/collaboration/create`, {
                collaboration: collaboration,
            });
            return new CreateSuccess(res, 'DAO Collaboration', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a dao collaboration'));
        }
    };

    /**
     * GET /api/dao/collaboration/get/{daoId}
     * @summary listForDAO
     * @tags dao
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    listForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/collaboration/list/${daoId}`);
            return new FetchSuccess(res, 'DAO Collaboration List', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a dao collaboration'));
        }
    };

    /**
     * DELETE /api/dao/collaboration/delete/{collaborationId}
     * @summary deleteCollaboration
     * @tags dao
     * @security BasicAuth
     * @param {string} collaborationId.path - Enter a collaborationId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteCollaboration = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const collaborationId = req.params.collaborationId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/collaboration/delete/${collaborationId}`);
            return new DeleteSuccess(res, 'DAO Collaboration', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a dao collaboration'));
        }
    };
}
