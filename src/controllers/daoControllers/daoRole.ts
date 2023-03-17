import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { DAORole } from './utils/types';

export class DAORoleController {
    /**
     * POST /api/dao/role/create
     * @summary createDAORole
     * @tags dao
     * @security BasicAuth
     * @param {DAORole} request.body.required - DAORole type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createDAORole = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const role: DAORole = req.body.role;

            const result = await axios.post(`${process.env.SERVICE_DAO}/role/create`, {
                role: role,
            });
            return new CreateSuccess(res, 'DAO ROLE', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a dao role'));
        }
    };

    /**
     * GET /api/dao/role/get/{daoId}
     * @summary getDAORole
     * @tags dao
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getDAORole = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/role/list/${daoId}`);
            return new FetchSuccess(res, 'DAO', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a dao'));
        }
    };

    /**
     * POST /api/dao/role/update
     * @summary updateDAORole
     * @tags dao
     * @security BasicAuth
     * @param {DAORole} request.body.required - DAORole type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateDAORole = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const role: DAORole = req.body.role;

            const result = await axios.post(`${process.env.SERVICE_DAO}/role/update`, {
                role,
            });
            return new UpdateSuccess(res, 'DAO', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating a dao'));
        }
    };

    /**
     * GET /api/dao/role/delete/{daoId}/{roleId}
     * @summary deleteRole
     * @tags dao
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @param {string} roleId.path - Enter a roleId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteRole = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const roleId = req.params.roleId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/role/delete/${daoId}/${roleId}`);
            return new DeleteSuccess(res, 'DAO', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a dao'));
        }
    };

    /**
     * A type
     * @typedef {object} createBulkRole
     * @property {string} dao_id.required - The dao_id
     * @property {string} roles.required - The roles
     */

    /**
     * POST /api/dao/role/createbulk
     * @summary createBulkRole
     * @tags dao
     * @security BasicAuth
     * @param {createBulkRole} request.body.required - createBulkRole type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createBulkRole = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { dao_id, roles } = req.body;

            const result = await axios.post(`${process.env.SERVICE_DAO}/role/createbulk`, {
                dao_id: dao_id,
                roles: roles,
            });
            return new CreateSuccess(res, 'DAO', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a dao'));
        }
    };

    /**
     * POST /api/dao/role/updatediscord
     * @summary updateDiscordRole
     * @tags dao
     * @security BasicAuth
     * @param {createBulkRole} request.body.required - updateDiscordRole type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateDiscordRole = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { dao_id, roles } = req.body;

            const result = await axios.post(`${process.env.SERVICE_DAO}/role/updatediscord`, {
                dao_id: dao_id,
                roles: roles,
            });

            return new UpdateSuccess(res, 'DAO', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating a dao'));
        }
    };

    /**
     * GET /api/dao/role/get/member/{daoId}/{memberId}
     * @summary getMemberRole
     * @tags dao
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getMemberRole = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/role/listbymemberid/${daoId}/${memberId}`);
            return new FetchSuccess(res, 'MEMBER ROLES for a DAO', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a role for a member'));
        }
    };
}
