import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { bulkMemberMap } from '../../lib/memberUtils';
import { DAOAccess, DAOAccessResponse } from './utils/types';

export class AccessController {
    /**
     * POST /api/access/create
     * @summary createAccess
     * @tags access
     * @security BasicAuth
     * @param {DAOAccess} request.body.required - DAO Access type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createAccess = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const access: DAOAccess = req.body.access;
            const result = await axios.post(`${process.env.SERVICE_DAO}/access/create`, {
                access,
            });
            return new CreateSuccess(res, 'Access', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating an access'));
        }
    };

    /**
     * GET /api/access/get/{daoId}
     * @summary getAccessForDAO
     * @tags access
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getAccessForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/access/listbydaoid/${daoId}`);
            let daoAccessResponse: DAOAccessResponse[] = [];
            const daoAccess = result.data;

            for (const access of daoAccess) {
                if (access.members) {
                    const members = await bulkMemberMap(access.members);
                    daoAccessResponse.push({
                        ...access,
                        members,
                    });
                } else {
                    daoAccessResponse.push({
                        ...access,
                        members: [],
                    });
                }
            }
            return new FetchSuccess(res, 'DAO Access Role', daoAccessResponse);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching access roles'));
        }
    };

    // getAccessForMember = async (req: Request, res: Response, next:NextFunction) => {
    //   try {
    //     const accessRoleId = req.params.roleId;
    //     const result = await axios.get(`${process.env.SERVICE_ACCESS}/access/${accessRoleId}`);
    //     return res.status(200).send({
    //       message: 'Access role fetched successfully',
    //       data: result.data.data,
    //     });
    //   } catch (err: any) {
    //     if (err.response) {
    //       return res
    //         .status(err.response.status)
    //         .send({ message: 'Error while fetching an Access Role', error: err.response.data });
    //     } else {
    //       return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    //     }
    //   }
    // };

    /**
     * POST /api/access/update
     * @summary updateAccessRole
     * @tags access
     * @security BasicAuth
     * @param {DAOAccess} request.body.required - DAO Access type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateAccessRole = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const access: DAOAccess = req.body.access;
            const result = await axios.post(`${process.env.SERVICE_DAO}/access/update`, {
                access,
            });
            return new UpdateSuccess(res, 'Access Role', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating an Access Role'));
        }
    };

    /**
     * DELETE /api/access/delete/{daoId}
     * @summary deleteAccess
     * @tags access
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteAccess = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_DAO}/access/delete/${req.params.daoId}`);
            return new DeleteSuccess(res, 'Access Role', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting an Access Role'));
        }
    };

    /**
     * GET /api/access/{daoId}/{memberId}
     * @summary getAccessForMember
     * @tags access
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getAccessForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_id = req.params.daoId;
            const member_id = req.params.memberId;
            const result = await axios.post(`${process.env.SERVICE_DAO}/access/formember`, {
                dao_id,
                member_id,
            });
            return new FetchSuccess(res, 'Access for member', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching access roles for member'));
        }
    };
}
