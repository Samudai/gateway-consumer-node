import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import { getDAOForMember } from '../../lib/daoHelpers';
import { auth, getAllDatabase, getDatabase, getDatabaseProperties, getPages } from '../../lib/notion';
import { createProjectFromNotion, createTaskFromNotion } from '../../lib/project';
import { MemberOnboardingFlowStep } from '../../utils/enums';
import { CreateNotionTaskParam, PropertyValue } from './utils/types';

export class NotionController {
    serviceNotion = `${process.env.SERVICE_PLUGIN}/plugins/notion`;

    /**
     * POST /api/plugin/notion/auth
     * @summary auth
     * @tags plugin
     * @security BasicAuth
     * @param {authGit} request.body.required - authGit type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    auth = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id: string = req.body.member_id;
            const code: string = req.body.code;
            const redirect_uri: string = req.body.redirectUri;
            const result = await auth(member_id, code, redirect_uri);
            // fetch DAOs of member
            const daos = await getDAOForMember(member_id);

            // if (!!daos) {
            //     const memberDao: DaoDetailParam[] = [];
            //     daos.forEach((value: MemberDAOView) => {
            //         const rolesArr: string[] = value.roles?.map((value: DAORole) => value.role_id);
            //         memberDao.push({
            //             dao_id: value.dao_id,
            //             roles: rolesArr,
            //         });
            //     });
            //     // Get all possible tasks imported from notion
            //     const tasks = await getNotionTasks(member_id, memberDao);
            //     if (!!tasks) {
            //         for (const task of tasks) {
            //             const page = await getPageByID(task.notion_page);
            //             console.log('page', page);
            //             const property = page.properties[task.notion_property];
            //             console.log(property);
            //             // check if user is assigned to any
            //             let assigned: boolean = false;
            //             if (property.type == 'people' && property.people?.length > 0) {
            //                 property.people.forEach((value) => {
            //                     if (value.id == result.owner.id) {
            //                         assigned = true;
            //                     }
            //                 });
            //             }
            //             // Assign member to task on samudai
            //             if (assigned) {
            //                 await assignMemberToNotionTask(task.task_id, member_id);
            //             }
            //         }
            //     }
            // }

            let onboardingStatus = false;

            const onboardingResult = await axios.get(`${process.env.SERVICE_MEMBER}/onboarding/${member_id}`);

            if (onboardingResult.data) {
                if (
                    onboardingResult.data.onboarding.admin === false &&
                    onboardingResult.data.onboarding.contributor === false
                ) {
                    onboardingStatus = false;
                } else if (
                    onboardingResult.data.onboarding.admin === true ||
                    onboardingResult.data.onboarding.contributor === true
                ) {
                    onboardingStatus = true;
                } else {
                    onboardingStatus = false;
                }
            } else {
                onboardingStatus = false;
            }

            if (!onboardingStatus) {
                const onboardingResult = await axios.post(`${process.env.SERVICE_ACTIVITY}/onboarding/add`, {
                    link_id: member_id,
                    step_id: MemberOnboardingFlowStep.INTEGRATIONS,
                    value: {
                        notion: {
                            code: code,
                            redirect_uri: redirect_uri,
                        },
                    },
                });
            }
            return res.status(200).send({
                message: 'Notion Auth successful',
                data: result,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Notion Auth failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from notion',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    /**
     * POST /api/plugin/notion/getalldatabase
     * @summary getAllDatabase
     * @tags plugin
     * @security BasicAuth
     * @param {string} request.body.required - member_id type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    getAllDatabase = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id: string = req.body.member_id;
            const result = await getAllDatabase(member_id);
            return res.status(200).send({
                message: 'Get all database successful',
                data: result,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Get all database failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from github',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    /**
     * A type
     * @typedef {object} getData
     * @property {string} member_id - The member_id
     * @property {string} database_id - The database_id
     */

    /**
     * POST /api/plugin/notion/getdatabaseproperties
     * @summary getDatabaseProperties
     * @tags plugin
     * @security BasicAuth
     * @param {getData} request.body.required - getData type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    getDatabaseProperties = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id = req.body.member_id;
            const database_id = req.body.database_id;
            const result = await getDatabaseProperties(member_id, database_id);
            return res.status(200).send({
                message: 'Get database properties successful',
                data: result,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Get database properties failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from github',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    /**
     * A type
     * @typedef {object} impData
     * @property {string} member_id - The member_id
     * @property {string} database_id - The database_id
     * @property {string} dao_id - The dao_id
     * @property {Array<PropertyValue>} property - The property
     * @property {string} department - The department
     * @property {string} notion_property - The notion_property
     */

    /**
     * POST /api/plugin/notion/getdatabaseproperties
     * @summary importDatabase
     * @tags plugin
     * @security BasicAuth
     * @param {getData} request.body.required - getData type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    importDatabase = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id: string = req.body.member_id;
            const database_id: string = req.body.database_id;
            const dao_id: string = req.body.dao_id;
            const property: PropertyValue[] = req.body.property;
            const department: string = req.body.department;
            const notion_property: string = req.body.notion_property;

            const database = await getDatabase(member_id, database_id);
            const project_id = await createProjectFromNotion(database, member_id, dao_id, department);
            const pages = await getPages(member_id, database_id);
            const params: CreateNotionTaskParam = {
                member_id: member_id,
                database_id: database_id,
                dao_id: dao_id,
                property: property,
                project_id: project_id,
                notion_property: notion_property,
            };
            const result = await createTaskFromNotion(params, pages);
            return res.status(200).send({
                message: 'Import notion database successful',
                data: result,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Import database failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from notion',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    /**
     * GET /api/plugin/notion/exists/{memberId}
     * @summary isExists
     * @tags plugin
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    isExists = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id: string = req.params.memberId;
            const result = await axios.get(`${this.serviceNotion}/exists/${member_id}`);
            return res.status(200).send({
                message: 'Check if notion account exists successful',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Check if notion account exists failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from notion',
                    error: JSON.stringify(err.request),
                });
            }
        }
    };

    /**
     * DELETE /api/plugin/notion/delete/{memberId}
     * @summary deleteNotion
     * @tags plugin
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteNotion = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id: string = req.params.memberId;
            const result = await axios.delete(`${this.serviceNotion}/${member_id}`);
            return res.status(200).send({
                message: 'Delete notion account successful',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Delete notion account failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from notion',
                    error: JSON.stringify(err),
                });
            }
        }
    };
}
