import axios from 'axios';
import { Request, Response } from 'express';
import { DAOSocial } from './utils/types';

export class DAOSocialController {
    createSocial = async (req: Request, res: Response) => {
        try {
            const daoSocial: DAOSocial[] = req.body.daoSocial;
            const result = await axios.post(`${process.env.SERVICE_DAO}/social/create`, {
                social: daoSocial,
            });
            return res.status(200).send({
                message: 'DAO social created successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while creating DAO social',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({
                    message: 'Internal server error',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    getSocial = async (req: Request, res: Response) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/social/list/${daoId}`);
            return res.status(200).send({
                message: 'DAO social fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while fetching DAO social',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({
                    message: 'Internal server error',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    updateSocial = async (req: Request, res: Response) => {
        try {
            const daoSocial: DAOSocial[] = req.body.daoSocial;
            const result = await axios.post(`${process.env.SERVICE_DAO}/social/update`, {
                social: daoSocial,
            });
            return res.status(200).send({
                message: 'DAO social updated successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while updating DAO social',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({
                    message: 'Internal server error',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    deleteSocial = async (req: Request, res: Response) => {
        try {
            const daoId = req.params.daoId;
            const socialId = req.params.socialId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/social/delete/${daoId}/${socialId}`);
            return res.status(200).send({
                message: 'DAO social deleted successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while deleting DAO social',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({
                    message: 'Internal server error',
                    error: JSON.stringify(err),
                });
            }
        }
    };
}
