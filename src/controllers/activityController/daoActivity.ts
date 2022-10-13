import { Response, Request } from 'express';
import axios from 'axios';
import { Activity } from './utils/types';

export class DAOActivityController {
    createActivity = async (req: Request, res: Response) => {
        try {
            const activity: Activity = req.body.activity;
            const daoId = req.body.daoId;
            const result = await axios.post(`${process.env.SERVICE_ACTIVITY}/activity/dao/add`, {
                activity: activity,
                dao_id: daoId,
            });
            res.status(201).send({ message: 'Activity created successfully', data: result.data.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while adding DAO Activity',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getDAOActivity = async (req: Request, res: Response) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/activity/dao/get/${daoId}`);
            res.status(200).send({ message: 'Activity fetched successfully', data: result.data.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while fetching DAO Activity',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getDAOActivityByAccess = async (req: Request, res: Response) => {
        try {
            const daoId = req.params.daoId;
            const access = req.params.access;
            const result = await axios.get(
                `${process.env.SERVICE_ACTIVITY}/activity/dao/getbyaccess/${daoId}/${access}`
            );
            res.status(200).send({ message: 'Activity fetched successfully', data: result.data.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while fetching DAO Activity',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getDAOActivityByVisibility = async (req: Request, res: Response) => {
        try {
            const daoId = req.params.daoId;
            const visibility = req.params.visibility;
            const result = await axios.get(
                `${process.env.SERVICE_ACTIVITY}/activity/dao/getbyvisibility/${daoId}/${visibility}`
            );
            res.status(200).send({ message: 'Activity fetched successfully', data: result.data.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while fetching DAO Activity',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
