import axios from 'axios';
import { Request, Response } from 'express';
import { combineTwoArrays } from '../../lib/utils';
import { AccessType, DAOAccess, ProjectAccess } from '../amsController/utils/types';
import { FetchMemberType } from '../memberController/utils/enums';
import { LinkType } from './utils/enums';
import { DAODetail, IMember, Project, ProjectColumn, ProjectResponse } from './utils/types';

export class ProjectController {
    createProject = async (req: Request, res: Response) => {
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
                    const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/fetch`, {
                        type: FetchMemberType.MEMBER_ID,
                        member_id: project.poc_member_id,
                    });
                    const poc_member: IMember = {
                        member_id: result.data.member.member_id,
                        username: result.data.member.username,
                    };
                    projectResponse.poc_member = poc_member;
                } else if (project.captain) {
                    const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/fetch`, {
                        type: FetchMemberType.MEMBER_ID,
                        member_id: project.captain,
                    });
                    const captain: IMember = {
                        member_id: result.data.member.member_id,
                        username: result.data.member.username,
                    };
                    projectResponse.captain_member = captain;
                }

                if (project.type === LinkType.DAO) {
                    const access = await axios.get(`${process.env.SERVICE_DAO}/access/listbydaoid/${project.link_id}`);
                    const accessData = access.data;

                    const manageProjectAccess = accessData.filter(
                        (access: DAOAccess) => access.access === AccessType.MANAGE_PROJECT
                    );

                    const createTaskAccess = accessData.filter(
                        (access: DAOAccess) => access.access === AccessType.CREATE_TASK
                    );

                    const manageDaoAccess = accessData.filter(
                        (access: DAOAccess) => access.access === AccessType.MANAGE_DAO
                    );

                    const manageProjectRoles = combineTwoArrays(manageProjectAccess[0].roles, manageDaoAccess[0].roles);

                    const projectAccess: ProjectAccess[] = [
                        {
                            project_id: project.project_id!,
                            access: AccessType.MANAGE_PROJECT,
                            members: [],
                            roles: manageProjectRoles,
                        },
                        {
                            project_id: project.project_id!,
                            access: AccessType.CREATE_TASK,
                            members: [],
                            roles: createTaskAccess[0].roles,
                        },
                        {
                            project_id: project.project_id!,
                            access: AccessType.VIEW,
                            members: [],
                            roles: manageProjectRoles,
                        },
                    ];

                    const result = await axios.post(`${process.env.SERVICE_PROJECT}/access/create`, {
                        access: projectAccess,
                    });
                }
            }
            res.status(201).send({ message: 'Project created successfully', data: projectResponse! });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while creating a project', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateProject = async (req: Request, res: Response) => {
        try {
            const project: Project = req.body.project;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/update`, {
                project: project,
            });
            res.status(201).send({ message: 'Project updated successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating a project', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getAllProjects = async (req: Request, res: Response) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/project/getall`);

            res.status(200).send({ message: 'Projects fetched successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching projects', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getProjectById = async (req: Request, res: Response) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/project/${req.params.projectId}`);
            const projectAccess = await axios.get(
                `${process.env.SERVICE_PROJECT}/access/listbyprojectid/${req.params.projectId}`
            );

            let projectResponse: ProjectResponse = { ...result.data };
            projectResponse.tasks = [];

            const project: Project = result.data;

            if (project.poc_member_id) {
                const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/fetch`, {
                    type: FetchMemberType.MEMBER_ID,
                    member_id: project.poc_member_id,
                });
                const poc_member: IMember = {
                    member_id: result.data.member.member_id,
                    username: result.data.member.username,
                    profile_picture: result.data.member.profile_picture,
                };
                projectResponse.poc_member = poc_member;
            }
            if (project.captain) {
                const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/fetch`, {
                    type: FetchMemberType.MEMBER_ID,
                    member_id: project.captain,
                });
                const captain: IMember = {
                    member_id: result.data.member.member_id,
                    username: result.data.member.username,
                    profile_picture: result.data.member.profile_picture,
                };
                projectResponse.captain_member = captain;
            }

            const data = {
                project: projectResponse,
                projectAccess: projectAccess.data,
            };
            res.status(200).send({ message: 'Project fetched successfully', data: data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching project', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getProjectByMember = async (req: Request, res: Response) => {
        try {
            const member_id: string = req.body.member_id;
            const daos: DAODetail[] = req.body.daos;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/bymember`, {
                member_id: member_id,
                daos: daos,
            });

            const projects: Project[] = result.data.projects;

            let projectResponses: ProjectResponse[] = [];

            projects.map((project) => {
                projectResponses.push({ ...project, tasks: [] });
            });

            res.status(200).send({ message: 'Projects fetched successfully', data: projectResponses });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching projects', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getByLinkId = async (req: Request, res: Response) => {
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

            projects.map((project) => {
                projectResponses.push({ ...project, tasks: [] });
            });

            res.status(200).send({ message: 'Projects fetched successfully', data: { projects: projectResponses } });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching projects', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    deleteProject = async (req: Request, res: Response) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_PROJECT}/project/${req.params.projectId}`);
            res.status(200).send({ message: 'Project deleted successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while deleting project', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    listTags = async (req: Request, res: Response) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/tag/list`);
            res.status(200).send({ message: 'Tags fetched successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching tags', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    linkGithub = async (req: Request, res: Response) => {
        try {
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/linkgithub`, {
                project_id: req.body.project_id,
                github_repos: req.body.github_repos,
                updated_by: req.body.updated_by,
            });
            res.status(200).send({ message: 'Github linked successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while linking github', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getContributorByProjectId = async (req: Request, res: Response) => {
        try {
            interface IContributor {
                [key: string]: number;
            }
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/project/contributor/${req.params.projectId}`);
            const taskCount: IContributor = result.data;
            const memberIds = Object.keys(result.data);
            // todo - optimise with member cache
            const memberList = await axios.post(`${process.env.SERVICE_MEMBER}/member/getbulkbyid`, {
                member_ids: memberIds,
            });

            const contributors = memberList.data.members.map((m: any) => {
                console.log(m)
                // todo: fix datatype here
                return {
                    member_id: m.member_id,
                    name: m.name,
                    username: m.username,
                    profile_picture: m.profile_picture,
                    task_count: taskCount[m.member_id]
                }
            })

            res.status(200).send({ message: 'Contributors fetched successfully', data: contributors });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching contributors', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateProjectColumn = async (req: Request, res: Response) => {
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
            res.status(200).send({ message: 'Project columns updated successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating project columns', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateProjectStatus = async (req: Request, res: Response) => {
        try {
            const project_id: string = req.body.projectId;
            const completed: string = req.body.completed;
            const updated_by = req.body.updated_by;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/update/completed`, {
                project_id: project_id,
                completed: completed,
                updated_by: updated_by,
            });
            res.status(200).send({ message: 'Project status updated successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating project status', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateProjectVisibility = async (req: Request, res: Response) => {
        try {
            const project_id: string = req.body.projectId;
            const visibility: string = req.body.visibility;
            const updated_by = req.body.updated_by;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/update/visibility`, {
                project_id: project_id,
                visibility: visibility,
                updated_by: updated_by,
            });
            res.status(200).send({ message: 'Project visibility updated successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while updating project visibility',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getWorkprogressForDAO = async (req: Request, res: Response) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/project/workprogress/${req.params.daoId}`);
            res.status(200).send({ message: 'Work progress fetched successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while fetching work progress',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    addInviteForProject = async (req: Request, res: Response) => {
        try {
            const invite_code = req.params.inviteCode;
            const member_id = req.params.memberId;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/access/byinvite`, {
                invite_code: invite_code,
                member_id: member_id,
            });

            res.status(200).send({ message: 'Invite added successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while adding invite',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
