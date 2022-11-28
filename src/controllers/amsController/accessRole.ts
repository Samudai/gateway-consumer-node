import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import { nextTick } from 'process';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../helper/SuccessHandler';
import { bulkMemberMap } from '../../lib/memberUtils';
import { DAOAccess, DAOAccessResponse } from './utils/types';

export class AccessController {
    createAccess = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const access: DAOAccess = req.body.access;
            const result = await axios.post(`${process.env.SERVICE_DAO}/access/create`, {
                access,
            });
            next(new CreateSuccess(result, 'ACCESS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating an access'));
        }
    };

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
            next(new FetchSuccess(daoAccessResponse, 'DAO ACCESS ROLE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching access roles'));
        }
    };

    // getAccessForMember = async (req: Request, res: Response) => {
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
    //         .send({ message: 'Something went wrong while fetching an access role', error: err.response.data });
    //     } else {
    //       return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    //     }
    //   }
    // };

    updateAccessRole = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const access: DAOAccess = req.body.access;
            const result = await axios.post(`${process.env.SERVICE_DAO}/access/update`, {
                access,
            });
            next(new UpdateSuccess(result, 'ACCESS ROLE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating an access role'));
        }
    };

    deleteAccess = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_DAO}/access/delete/${req.params.daoId}`);
            next(new DeleteSuccess(result, 'ACCESS ROLE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting an access role'));
        }
    };

    getAccessForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_id = req.params.daoId;
            const member_id = req.params.memberId;
            const result = await axios.post(`${process.env.SERVICE_DAO}/access/formember`, {
                dao_id,
                member_id,
            });
            next(new FetchSuccess(result, 'ACCESS ROLE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching access roles'));
        }
    };
}
