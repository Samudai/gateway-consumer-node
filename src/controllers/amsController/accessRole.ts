import axios from 'axios';
import { Request, Response } from 'express';
import { DAOAccess } from './utils/types';

export class AccessController {
    createAccess = async (req: Request, res: Response) => {
        try {
            const access: DAOAccess = req.body.access;
            const result = await axios.post(`${process.env.SERVICE_DAO}/access/create`, {
                access,
            });
            return res.status(201).send({
                message: 'Access created successfully',
                data: result.data.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while creating an access', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getAccessForDAO = async (req: Request, res: Response) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/access/listbydaoId/${daoId}`);
            return res.status(200).send({
                message: 'Access roles fetched successfully',
                data: result.data.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching access roles', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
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

    updateAccessRole = async (req: Request, res: Response) => {
        try {
            const access = req.body.access;
            const dao_id = req.params.daoId;
            const members = req.body.members;
            const roles = req.body.roles;
            const accessData = {
                access,
                dao_id,
                members,
                roles,
            };
            const result = await axios.post(`${process.env.SERVICE_DAO}/access/update`, {
                access: accessData,
            });
            return res.status(201).send({
                message: 'Access role updated successfully',
                data: result.data.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating an access role', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    deleteAccess = async (req: Request, res: Response) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_DAO}/access/delete/${req.params.daoId}`);
            return res.status(200).send({
                message: 'Access role deleted successfully',
                data: result.data.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while deleting an access role', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getAccessForMember = async (req: Request, res: Response) => {
        try {
            const dao_id = req.params.daoId;
            const member_id = req.params.memberId;
            const result = await axios.post(`${process.env.SERVICE_DAO}/access/formember`, {
                dao_id,
                member_id,
            });
            return res.status(200).send({
                message: 'Access roles fetched successfully',
                data: result.data.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching access roles', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
