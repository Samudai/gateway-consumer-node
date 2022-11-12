import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../helper/SuccessHandler';
import { DAOInvite } from './utils/types';

export class DAOInviteController {
    create = async (req: Request, res: Response) => {
        try {
            const dao_id: string = req.body.dao_id;
            const created_by: string = req.body.created_by;
            const result = await axios.post(`${process.env.SERVICE_DAO}/daoinvite/create`, {
                dao_id,
                created_by,
            });
            return res.status(200).send({
                message: 'DAO invite created successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while creating a dao invite', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    deleteInvite = async (req: Request, res: Response) => {
        try {
            const inviteId = req.params.inviteId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/daoinvite/delete/${inviteId}`);
            return res.status(200).send({
                message: 'DAO invite deleted successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while deleting a dao invite', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    addMemberByInvite = async (req: Request, res: Response) => {
        try {
            const invite_code = req.body.invite_code;
            const member_id: string = req.body.member_id;
            const result = await axios.post(`${process.env.SERVICE_DAO}/daoinvite/addmember`, {
                invite_code,
                member_id,
            });
            return res.status(200).send({
                message: 'Member added successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while adding a member', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
