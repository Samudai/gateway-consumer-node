import axios from 'axios';
import { Request, Response } from 'express';
import { getDaoForMember } from '../../lib/dao';
import { ProjectType, Visibility } from '../projectController/utils/enums';
import { DAO, MemberDAOView } from './utils/types';

export class DAOProfileController {
    createDaoProfile = async (req: Request, res: Response) => {
        try {
            const daoProfile: DAO = req.body.daoProfile;
            const result = await axios.post(`${process.env.SERVICE_DAO}/dao/create`, {
                dao: daoProfile,
            });

            return res.status(200).send({
                message: 'DAO created successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while creating a dao', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getDaoProfile = async (req: Request, res: Response) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/dao/${daoId}`);
            return res.status(200).send({
                message: 'DAO fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching a dao', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getDaobyGuildId = async (req: Request, res: Response) => {
        try {
            const guildId = req.params.guildId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/dao/byguildid/${guildId}`);
            return res.status(200).send({
                message: 'DAO fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching a dao', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getDaoForMember = async (req: Request, res: Response) => {
        try {
            const memberId = req.params.memberId;
            const result = await getDaoForMember(memberId);
            return res.status(200).send({
                message: 'DAO fetched successfully',
                data: result,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching a dao', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateDaoProfile = async (req: Request, res: Response) => {
        try {
            const daoProfile: DAO = req.body.daoProfile;
            const result = await axios.post(`${process.env.SERVICE_DAO}/dao/update`, {
                dao: daoProfile,
            });
            return res.status(201).send({
                message: 'DAO updated successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating a dao', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    deleteDao = async (req: Request, res: Response) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/dao/delete/${daoId}`);
            return res.status(200).send({
                message: 'DAO deleted successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while deleting a dao', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getMembersByAccess = async (req: Request, res: Response) => {
        try {
            const daoId = req.params.daoId;
            const access = req.params.access;
            const result = await axios.get(`${process.env.SERVICE_DAO}/dao/members/${daoId}/${access}`);
            return res.status(200).send({
                message: 'DAO admins fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching dao admins', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    addSnapshot = async (req: Request, res: Response) => {
        try {
            const dao_id = req.body.daoId;
            const snapshot = req.body.snapshot;
            const result = await axios.post(`${process.env.SERVICE_DAO}/dao/update/snapshot`, {
                dao_id,
                snapshot: snapshot,
            });
            return res.status(201).send({
                message: 'Snapshot added successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while adding a snapshot', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getLatestDAOForMember = async (req: Request, res: Response) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/dao/bymemberid/${memberId}`);
            const daos: MemberDAOView[] = result.data.dao;
            console.log(daos);

            if (daos.length > 0) {
                const dao_id = daos.find((dao) => dao.onboarding === false)?.dao_id;

                return res.status(200).send({
                    message: 'DAO fetched successfully',
                    data: dao_id,
                });
            } else {
                return res.status(200).send({
                    message: 'DAO fetched successfully',
                    data: null,
                });
            }
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching a dao', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateOnBoardingForDAO = async (req: Request, res: Response) => {
        try {
            const dao_id = req.body.daoId;
            const onboarding = req.body.onboarding;
            const updated_by = req.body.updated_by;
            const result = await axios.post(`${process.env.SERVICE_DAO}/dao/update/onboarding`, {
                dao_id,
                onboarding,
            });

            if (onboarding === true && result.status === 201) {
                const defaultProject = {
                    link_id: dao_id,
                    type: ProjectType.DAO,
                    title: 'Default Project',
                    description: 'Project Board',
                    visibility: Visibility.PRIVATE,
                    created_by: updated_by,
                    default: true,
                    completed: false,
                };
                return res.status(201).send({
                    message: 'Onboarding updated successfully',
                    data: result.data,
                });
            } else {
                return res.status(400).send({
                    message: 'Onboarding Failed',
                    data: null,
                });
            }
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating onboarding', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
