import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../helper/SuccessHandler';
import { DAORole } from './utils/types';

export class DAORoleController {
    createDaoRole = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const role: DAORole = req.body.role;

            const result = await axios.post(`${process.env.SERVICE_DAO}/role/create`, {
                role: role,
            });
            next(new CreateSuccess(result, 'DAO ROLE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a dao role'));
        }
    };

    getDaoRole = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/role/list/${daoId}`);
            next(new FetchSuccess(result, 'DAO'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a dao'));
        }
    };

    updateDaoRole = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const role: DAORole = req.body.role;

            const result = await axios.post(`${process.env.SERVICE_DAO}/role/update`, {
                role,
            });
            next(new UpdateSuccess(result, 'DAO'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating a dao'));
        }
    };

    deleteRole = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const roleId = req.params.roleId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/role/delete/${daoId}/${roleId}`);
            next(new DeleteSuccess(result, 'DAO'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting a dao'));
        }
    };

    createBulkRole = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { dao_id, roles } = req.body;

            const result = await axios.post(`${process.env.SERVICE_DAO}/role/createbulk`, {
                dao_id: dao_id,
                roles: roles,
            });
            next(new CreateSuccess(result, 'DAO'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a dao'));
        }
    };

    updateDiscordRole = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { dao_id, roles } = req.body;

            const result = await axios.post(`${process.env.SERVICE_DAO}/role/updatediscord`, {
                dao_id: dao_id,
                roles: roles,
            });

            next(new UpdateSuccess(result, 'DAO'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating a dao'));
        }
    };

    getMemberRole = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/role/listbymemberid/${daoId}/${memberId}`);
            next(new FetchSuccess(result, 'MEMBER ROLES for a DAO'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a role for a member'));
        }
    };
}
