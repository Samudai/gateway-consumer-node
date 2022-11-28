import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import {
    AddSuccess,
    BadGateway,
    CreateSuccess,
    DeleteSuccess,
    FetchSuccess,
    UpdateSuccess,
} from '../../helper/SuccessHandler';
import { getDaoForMember, getDAOInfo } from '../../lib/daoHelpers';
import { DAOOnboardingFlow } from '../../utils/enums';
import { Dashboard } from '../dashboardController/utils/types';
import { LinkType, ProjectType, Visibility } from '../projectController/utils/enums';
import { Project } from '../projectController/utils/types';
import { DAO, MemberDAOView } from './utils/types';

export class DAOProfileController {
    createDaoProfile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoProfile: DAO = req.body.daoProfile;
            const result = await axios.post(`${process.env.SERVICE_DAO}/dao/create`, {
                dao: daoProfile,
            });
            new CreateSuccess(res, 'Dao profile', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while creating a dao profile'));
        }
    };

    getDaoProfile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/dao/${daoId}`);
            new FetchSuccess(res, 'Dao Profile', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while fetching a dao profile'));
        }
    };

    getDaobyGuildId = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const guildId = req.params.guildId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/dao/byguildid/${guildId}`);
            if (result.data.dao) {
                new FetchSuccess(res, 'Dao by Guild Id', result);
            } else {
                new FetchSuccess(res, 'Dao by Guild Id', null);
            }
        } catch (err: any) {
            next(new ErrorException(err, 'Error while fetching a dao by Guild Id'));
        }
    };

    getDaoForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await getDaoForMember(memberId);
            new FetchSuccess(res, 'Dao for Member', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while fetching a dao for member'));
        }
    };

    updateDaoProfile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoProfile: DAO = req.body.daoProfile;
            const result = await axios.post(`${process.env.SERVICE_DAO}/dao/update`, {
                dao: daoProfile,
            });
            new UpdateSuccess(res, 'Dao Profile', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while updating a dao profile'));
        }
    };

    deleteDao = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/dao/delete/${daoId}`);
            new DeleteSuccess(res, 'DAO', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while deleting a dao'));
        }
    };

    getMembersByAccess = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const access = req.params.access;
            const result = await axios.get(`${process.env.SERVICE_DAO}/dao/members/${daoId}/${access}`);
            new FetchSuccess(res, 'Dao Members By Access', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while fetching Dao Members By Access'));
        }
    };

    addSnapshot = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_id = req.body.daoId;
            const snapshot = req.body.snapshot;
            const result = await axios.post(`${process.env.SERVICE_DAO}/dao/update/snapshot`, {
                dao_id,
                snapshot: snapshot,
            });
            new AddSuccess(res, 'Snapshot', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while adding a snapshot'));
        }
    };

    getLatestDAOForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/dao/bymemberid/${memberId}`);
            const daos: MemberDAOView[] = result.data.dao;

            // console.log(result.data.dao);

            if (daos && daos.length > 0) {
                const dao_id = daos.find((dao) => dao.onboarding === false)?.dao_id;
                new FetchSuccess(res, 'Latest Dao for Member', result);
            }
            new DeleteSuccess(res, 'Latest Dao for Member', null);
        } catch (err: any) {
            if (err.response) {
                new FetchSuccess(res, 'Latest Dao for Member not', null);
            } else {
                new FetchSuccess(res, 'Latest Dao for Member not', null);
            }
        }
    };

    updateOnBoardingForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_id = req.body.daoId;
            const onboarding = req.body.onboarding;
            const member_id = req.body.member_id;

            const result = await axios.post(`${process.env.SERVICE_DAO}/dao/update/onboarding`, {
                dao_id,
                onboarding,
            });

            const dao = await getDAOInfo(dao_id);

            if (onboarding === true && result.status === 200) {
                const project: Project = {
                    link_id: dao_id,
                    type: LinkType.DAO,
                    project_type: ProjectType.INTERNAL,
                    title: `${dao.name} Task Board`,
                    description: 'DAO Internal project Board',
                    visibility: Visibility.PUBLIC,
                    created_by: member_id,
                    completed: false,
                    pinned: true,
                };

                const projectResult = await axios.post(`${process.env.SERVICE_PROJECT}/project/create`, {
                    project,
                });

                // const access: DAOAccess = {
                //     id: '',
                //     dao_id: dao_id,
                //     access: AccessType.MANAGE_DAO,
                //     members: [member_id],
                //     roles: [],
                // };

                // const accessResult = await axios.post(`${process.env.SERVICE_DAO}/access/create`, {
                //     access,
                // });

                // const daoRoles = await axios.get(`${process.env.SERVICE_DAO}/role/list/${dao_id}`);
                // let roles: string[] = [];

                // daoRoles.data.roles.forEach((role: DAORole) => {
                //     roles.push(role.role_id);
                // });

                // const viewAccess: DAOAccess = {
                //     id: '',
                //     dao_id: dao_id,
                //     access: AccessType.VIEW,
                //     members: [member_id],
                //     roles: roles,
                // };

                // const viewAccessResult = await axios.post(`${process.env.SERVICE_DAO}/access/create`, {
                //     access: viewAccess,
                // });

                const daoDashboard: Dashboard = {
                    dao_id: dao_id,
                    dashboard_name: 'DAO Dashboard',
                    description: 'DAO Default Dashboard',
                    default: true,
                    visibility: 'public',
                };

                const dashboardResult = await axios.post(`${process.env.SERVICE_DASHBOARD}/dashboard/create`, {
                    dashboard: daoDashboard,
                });

                const deleteOnboarding = await axios.delete(
                    `${process.env.SERVICE_ACTIVITY}/onboarding/delete/${dao_id}`
                );
                new UpdateSuccess(res, 'Onboarding for Dao', null);
            } else {
                new BadGateway(res, 'Onboarding');
            }
        } catch (err: any) {
            next(new ErrorException(err, 'Error while updating onboarding'));
        }
    };
}
