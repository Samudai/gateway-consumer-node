import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { getMemberAccessForDAO, getVisibilityAccessLevel } from '../../lib/accessHelpers';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { bulkMemberMap, mapMemberToUsername } from '../../lib/memberUtils';
import { DAOEventContext, DAOEventType } from '../discoveryController/utils/enums';
import { DAOEvent } from '../discoveryController/utils/types';
import { DAODetail, IMember, Project, ProjectColumn, ProjectResponse } from './utils/types';

export class ProjectController {
    /**
     * POST /api/project/create
     * @summary createProject
     * @tags project
     * @security BasicAuth
     * @param {Project} request.body.required - Project type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createProject = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const project: Project = req.body.project;
            let projectResponse: ProjectResponse;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/create`, {
                project: project,
            });
            project.project_id = result.data.project_id;

            if (result.status === 200) {
                project.project_id = result.data.project_id;
                projectResponse = { ...project };
                projectResponse.tasks = [];
                if (project.poc_member_id) {
                    const result = await mapMemberToUsername(project.poc_member_id);
                    if (result) {
                        const poc_member: IMember = {
                            member_id: result.member_id,
                            username: result.username,
                            profile_picture: result.profile_picture,
                            name: result.name,
                        };
                        projectResponse.poc_member = poc_member;
                    } else {
                        const poc_member: IMember = {
                            member_id: project.poc_member_id,
                            username: 'Unknown',
                            profile_picture: '',
                            name: 'Unknown',
                        };
                        projectResponse.poc_member = poc_member;
                    }
                } else if (project.captain) {
                    const result = await mapMemberToUsername(project.captain);
                    if (result) {
                        const captain: IMember = {
                            member_id: result.member_id,
                            username: result.username,
                            profile_picture: result.profile_picture,
                        };
                        projectResponse.captain_member = captain;
                    } else {
                        const captain: IMember = {
                            member_id: project.captain,
                            username: 'Unknown',
                            profile_picture: '',
                            name: 'Unknown',
                        };
                        projectResponse.captain_member = captain;
                    }
                }

                const daoEvent: DAOEvent = {
                    dao_id: project.link_id,
                    event_type: DAOEventType.PROJECT_CREATED,
                    event_context: DAOEventContext.PROJECT,
                };
                await axios.post(`${process.env.SERVICE_DISCOVERY}/events/dao/create`, {
                    event: daoEvent,
                });
            }

            return new CreateSuccess(res, 'Project', projectResponse!);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating project'));
        }
    };

    /**
     * POST /api/project/update
     * @summary updateProject
     * @tags project
     * @security BasicAuth
     * @param {Project} request.body.required - Project type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateProject = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const project: Project = req.body.project;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/update`, {
                project: project,
            });
            return new UpdateSuccess(res, 'Project', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating project'));
        }
    };

    /**
     * GET /api/project/getall
     * @summary getAllProjects
     * @tags project
     * @security BasicAuth
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getAllProjects = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/project/getall`);

            return new FetchSuccess(res, 'All Projects', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching projects'));
        }
    };

    /**
     * GET /api/project/{projectId}
     * @summary getProjectById
     * @tags project
     * @security BasicAuth
     * @param {string} projectId.path - Enter a projectId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getProjectById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/project/${req.params.projectId}`);
            const projectAccess = await axios.get(
                `${process.env.SERVICE_PROJECT}/access/listbyprojectid/${req.params.projectId}`
            );
            const memberAccess = res.locals.projectAccess;
            let projectResponse: ProjectResponse = { ...result.data };
            projectResponse.tasks = [];

            const project: Project = result.data;

            const memberList = await bulkMemberMap(project.contributors!);
            projectResponse.contributor_list = memberList;
            projectResponse.access = memberAccess;

            if (project.poc_member_id) {
                const result = await mapMemberToUsername(project.poc_member_id);
                if (result) {
                    const poc_member: IMember = {
                        member_id: result.member_id,
                        username: result.username,
                        profile_picture: result.profile_picture,
                        name: result.name,
                    };
                    projectResponse.poc_member = poc_member;
                } else {
                    const poc_member: IMember = {
                        member_id: project.poc_member_id,
                        username: 'Unknown',
                        profile_picture: '',
                        name: 'Unknown',
                    };
                    projectResponse.poc_member = poc_member;
                }
            }
            if (project.captain) {
                const result = await mapMemberToUsername(project.captain);
                if (result) {
                    const captain: IMember = {
                        member_id: result.member_id,
                        username: result.username,
                        profile_picture: result.profile_picture,
                    };
                    projectResponse.captain_member = captain;
                } else {
                    const captain: IMember = {
                        member_id: project.captain,
                        username: 'Unknown',
                        profile_picture: '',
                        name: 'Unknown',
                    };
                    projectResponse.captain_member = captain;
                }
            }

            const data = {
                project: projectResponse,
                project_access: projectAccess.data,
            };
            return new FetchSuccess(res, 'Project', data);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching project by ID'));
        }
    };

    /**
     * A type
     * @typedef {object} getProDao
     * @property {string} member_id.required - The member_id
     * @property {Array<DAODetail>} daos.required - The daos
     */

    /**
     * POST /api/project/get/bymemberdao
     * @summary getProjectByMemberDAO
     * @tags project
     * @security BasicAuth
     * @param {getProDao} request.body.required
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    getProjectByMemberDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId: string = req.body.member_id;
            const daos: DAODetail[] = req.body.daos;
            //let daoAccess = res.locals.access;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/bymemberdao`, {
                member_id: memberId,
                daos: daos,
            });

            const projects = result.data.projects;
            let projectResponses: ProjectResponse[] = [];
            let memberList: IMember[] = [];
            if (projects) {
                for (const project of projects) {
                    const daoAccess = await getMemberAccessForDAO(memberId, project.link_id);
                    let highestAccess = getVisibilityAccessLevel(
                        daoAccess,
                        project.access,
                        project.visibility,
                        project.project_type
                    );
                    highestAccess =
                        highestAccess === 'manage_dao' || highestAccess === 'manage_project'
                            ? 'manage_project'
                            : highestAccess;

                    if (project.contributors.length > 0) {
                        memberList = await bulkMemberMap(project.contributors!);
                    }
                    if (highestAccess !== 'hidden') {
                        projectResponses.push({
                            ...project,
                            access: highestAccess,
                            tasks: [],
                            contributor_list: memberList,
                        });
                    }
                }

                return new FetchSuccess(res, 'Projects by Member DAO', projectResponses);
            } else {
                return new FetchSuccess(res, 'Projects by Member DAO', []);
            }
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching projects by Member DAO'));
        }
    };

    /**
     * POST /api/project/get/bymember
     * @summary getProjectByMember
     * @tags project
     * @security BasicAuth
     * @param {getProDao} request.body.required
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    getProjectByMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id: string = req.body.member_id;
            const daos: DAODetail[] = req.body.daos;

            //let daoAccess = res.locals.access;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/bymember`, {
                member_id: member_id,
                daos: daos,
            });

            const projects = result.data.projects;
            let projectResponses: ProjectResponse[] = [];
            let memberList: IMember[] = [];
            if (projects) {
                for (const project of projects) {
                    const daoAccess = await getMemberAccessForDAO(member_id, project.link_id);
                    console.log(daoAccess);
                    let highestAccess = getVisibilityAccessLevel(
                        daoAccess,
                        project.access,
                        project.visibility,
                        project.project_type
                    );
                    highestAccess =
                        highestAccess === 'manage_dao' || highestAccess === 'manage_project'
                            ? 'manage_project'
                            : highestAccess;
                    if (project.contributors.length > 0) {
                        memberList = await bulkMemberMap(project.contributors!);
                    }
                    if (highestAccess !== 'hidden') {
                        projectResponses.push({
                            ...project,
                            access: highestAccess,
                            tasks: [],
                            contributor_list: memberList,
                        });
                    }
                }

                return new FetchSuccess(res, 'Projects by Member', projectResponses);
            } else {
                return new FetchSuccess(res, 'Projects by Member', []);
            }
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching projects by Member'));
        }
    };

    /**
     * GET /api/project/getall/{linkId}
     * @summary getByLinkId
     * @tags provider
     * @security BasicAuth
     * @param {string} linkId.path.required - Enter a linkId
     * @param {string} page.query - Enter a page query
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getByLinkId = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 10;
            const offset = (parseInt(page) - 1) * limit;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/bylinkid/${req.params.linkId}`, {
                limit: limit,
                offset: offset,
            });

            const projects: Project[] = result.data.projects;

            let projectResponses: ProjectResponse[] = [];

            for (const project of projects) {
                let projectResponse: ProjectResponse = { ...project };
                const memberList = await bulkMemberMap(project.contributors!);
                projectResponse.contributor_list = memberList;
                projectResponse.tasks = [];
                projectResponses.push(projectResponse);
            }

            return new FetchSuccess(res, 'Projects by Link ID', { projects: projectResponses });
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching projects by LinkID'));
        }
    };

    /**
     * DELETE /api/project/delete/{projectId}
     * @summary deleteProject
     * @tags project
     * @security BasicAuth
     * @param {string} projectId.path.required - Enter a projectId
     * @param {string} daoid.header - Enter a daoid header
     * @param {string} page.query - Enter a page query
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteProject = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const projectId: string = req.params.projectId;
            const daoId: string = req.headers.daoid as string;
            const result = await axios.delete(`${process.env.SERVICE_PROJECT}/project/${projectId}`);

            if (result.status === 200) {
                const daoEvent: DAOEvent = {
                    dao_id: daoId,
                    event_type: DAOEventType.PROJECT_DELETED,
                    event_context: DAOEventContext.PROJECT,
                };
                await axios.post(`${process.env.SERVICE_DISCOVERY}/events/dao/create`, {
                    event: daoEvent,
                });
            }
            return new DeleteSuccess(res, 'Project', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting project'));
        }
    };

    /**
     * GET /api/project/list/tags
     * @summary listTags
     * @tags project
     * @security BasicAuth
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    listTags = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/tag/list`);
            return new FetchSuccess(res, 'Tags', result.data.tags);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching tags'));
        }
    };

    linkGithub = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/linkgithub`, {
                project_id: req.body.project_id,
                github_repos: req.body.github_repos,
                updated_by: req.body.updated_by,
            });
            return new UpdateSuccess(res, 'Github linked', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while linking github'));
        }
    };

    /**
     * GET /api/project/contributor/{projectId}
     * @summary listTags
     * @tags project
     * @security BasicAuth
     * @param {string} projectId.path.required - Enter a projectId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getContributorByProjectId = async (req: Request, res: Response, next: NextFunction) => {
        try {
            interface IContributor {
                [key: string]: number;
            }
            const result = await axios.get(
                `${process.env.SERVICE_PROJECT}/project/contributor/${req.params.projectId}`
            );

            const taskCount: IContributor = result.data;
            const memberIds = Object.keys(result.data);
            const memberList = await bulkMemberMap(memberIds);
            const contributors = memberList.map((m: any) => {
                // todo: fix datatype here
                return {
                    member_id: m.member_id,
                    name: m.name,
                    username: m.username,
                    profile_picture: m.profile_picture,
                    task_count: taskCount[m.member_id],
                };
            });

            return new FetchSuccess(res, 'Contributors', contributors);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching contributors'));
        }
    };

    /**
     * A type
     * @typedef {object} upProCol
     * @property {string} projectId - The projectId
     * @property {Array<ProjectColumn>} columns - The columns
     * @property {string} updatedBy - The updatedBy
     * @property {string} totalCol - The totalCol
     */

    /**
     * POST /api/project/update/columns
     * @summary updateProjectColumn
     * @tags project
     * @security BasicAuth
     * @param {upProCol} request.body.required - upProCol type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateProjectColumn = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const project_id: string = req.body.projectId;
            const columns: ProjectColumn[] = req.body.columns;
            const updated_by = req.body.updatedBy;
            const total_col = req.body.totalCol;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/update/columns`, {
                project_id: project_id,
                columns: columns,
                updated_by: updated_by,
                total_col: total_col,
            });
            return new UpdateSuccess(res, 'Project Columns', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating project columns'));
        }
    };

    /**
     * A type
     * @typedef {object} upProCom
     * @property {string} daoId - The daoId
     * @property {string} projectId - The projectId
     * @property {string} completed - The completed
     * @property {string} updatedBy - The updatedBy
     */

    /**
     * POST /api/project/update/status
     * @summary updateProjectCompleted
     * @tags project
     * @security BasicAuth
     * @param {upProCom} request.body.required - upProCom type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateProjectCompleted = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId: string = req.body.daoId;
            const projectId: string = req.body.projectId;
            const completed: string = req.body.completed;
            const updatedBy = req.body.updated_by;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/update/completed`, {
                project_id: projectId,
                completed: completed,
                updated_by: updatedBy,
            });

            if (result.status === 200) {
                const daoEvent: DAOEvent = {
                    dao_id: daoId,
                    event_type: DAOEventType.PROJECT_COMPLETED,
                    event_context: DAOEventContext.PROJECT,
                };
                await axios.post(`${process.env.SERVICE_DISCOVERY}/events/dao/create`, {
                    event: daoEvent,
                });
            }

            return new UpdateSuccess(res, 'Project Completed', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating project status'));
        }
    };

    /**
     * A type
     * @typedef {object} upProVis
     * @property {string} projectId - The projectId
     * @property {string} visibility - The visibility
     * @property {string} updated_by - The updated_by
     */

    /**
     * POST /api/project/update/visibility
     * @summary updateProjectVisibility
     * @tags project
     * @security BasicAuth
     * @param {upProVis} request.body.required - upProVis type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateProjectVisibility = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const project_id: string = req.body.projectId;
            const visibility: string = req.body.visibility;
            const updated_by = req.body.updated_by;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/update/visibility`, {
                project_id: project_id,
                visibility: visibility,
                updated_by: updated_by,
            });

            return new UpdateSuccess(res, 'Project Visibility', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating project visibility'));
        }
    };

    /**
     * GET /api/project/get/workprogress/{daoId}
     * @summary getWorkprogressForDAO
     * @tags project
     * @security BasicAuth
     * @param {string} daoId.path.required - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getWorkprogressForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/project/workprogress/${req.params.daoId}`);

            return new FetchSuccess(res, 'Workprogress', result.data);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching work progress'));
        }
    };

    /**
     * GET /api/project/invite/access/{inviteCode}/{memberId}
     * @summary addInviteForProject
     * @tags project
     * @security BasicAuth
     * @param {string} inviteCode.path.required - Enter a inviteCode
     * @param {string} memberId.path.required - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    addInviteForProject = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const invite_code = req.params.inviteCode;
            const member_id = req.params.memberId;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/access/byinvite`, {
                invite_code: invite_code,
                member_id: member_id,
            });

            return new CreateSuccess(res, 'Invite', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while adding invite'));
        }
    };

    /**
     * GET /api/project/get/investment/{daoId}
     * @summary getInvestmentProjectForDAO
     * @tags project
     * @security BasicAuth
     * @param {string} daoId.path.required - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getInvestmentProjectForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/project/investment/${daoId}`);

            return new FetchSuccess(res, 'Investment Projects', result.data);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching investment project'));
        }
    };

    /**
     * A type
     * @typedef {object} upPin
     * @property {string} projectId - The projectId
     * @property {string} linkId - The linkId
     * @property {boolean} pinned - The pinned
     * @property {string} updatedBy - The updatedBy
     */

    /**
     * POST /api/project/update/pinned
     * @summary updatePinnedProject
     * @tags project
     * @security BasicAuth
     * @param {upPin} request.body.required - upProVis type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updatePinnedProject = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const project_id: string = req.body.projectId;
            const link_id = req.body.linkId;
            const pinned: boolean = req.body.pinned;
            const updated_by = req.body.updatedBy;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/update/pinned`, {
                project_id: project_id,
                pinned: pinned,
                updated_by: updated_by,
                link_id: link_id,
            });

            if (pinned && result.data.updated) {
                return new UpdateSuccess(res, 'Project Pin', result);
            } else if (!pinned && result.data.updated) {
                return new UpdateSuccess(res, 'Project Unpin', result);
            } else if (pinned && !result.data.updated) {
                return res.status(400).send({ message: 'Cannot pin more than 4 projects', data: result.data });
            } else {
                return res.status(400).send({ message: 'Cannot unpin project', data: result.data });
            }
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating project pinned'));
        }
    };
}
