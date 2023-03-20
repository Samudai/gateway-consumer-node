import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess } from '../../lib/helper/Responsehandler';
import { AccessControlConditions, ResourceId } from './utils/types';

export class TokenGatingController {
    /**
     * A type
     * @typedef {object} addTok
     * @property {string} daoId - The daoId
     * @property {AccessControlConditions} accessControlConditions - The accessControlConditions
     * @property {ResourceId} resourceId - The resourceId
     */

    /**
     * POST /api/web3/tokengating/add
     * @summary addTokenGating
     * @tags web3
     * @security BasicAuth
     * @param {addTok} request.body.required - addTok type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    addTokenGating = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_id: string = req.body.daoId;
            const accessControlConditions: AccessControlConditions = req.body.accessControlConditions;
            const resourceId: ResourceId = req.body.resourceId;
            const result = await axios.post(`${process.env.SERVICE_WEB3}/web3/tokengating/add`, {
                dao_id,
                accessControlConditions,
                resourceId,
            });
            if (result.status === 201) {
                const result = await axios.post(`${process.env.SERVICE_DAO}/dao/update/tokengating`, {
                    dao_id: dao_id,
                    token_gating: true,
                });
            }
            return new CreateSuccess(res, 'TOKEN GATING', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Could not create token gating'));
        }
    };

    /**
     * GET /api/web3/tokengating/get/{daoId}
     * @summary getTokenGating
     * @tags web3
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getTokenGating = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_id: string = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_WEB3}/web3/tokengating/get/${dao_id}`);
            return new FetchSuccess(res, 'TOKEN GATING', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Could not fetch token gating'));
        }
    };

    /**
     * DELETE /api/web3/tokengating/delete/{daoId}
     * @summary deleteTokenGating
     * @tags web3
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteTokenGating = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_id: string = req.params.daoId;
            const result = await axios.delete(`${process.env.SERVICE_WEB3}/web3/tokengating/delete/${dao_id}`);
            return new DeleteSuccess(res, 'TOKEN GATING', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Could not delete token gating'));
        }
    };
}
