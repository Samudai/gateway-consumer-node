import {
    AccessEnums,
    DAODetail,
    DAOEvent,
    DiscoveryEnums,
    IMember,
    Project,
    ProjectColumn,
    ProjectResponse,
} from '@samudai_xyz/gateway-consumer-types';
import { Visibility } from '@samudai_xyz/gateway-consumer-types/dist/types/project/enums';
import axios from 'axios';
import { Request, Response } from 'express';
import { redis } from '../../config/redisConfig';
import { getMemberAccessForDAO, getVisibilityAccessLevel } from '../../lib/accessHelpers';
import { bulkMemberMap, mapMemberToUsername } from '../../lib/memberUtils';
import { getDepartments } from '../../lib/project';

const TTL = 120; // Replace with your desired TTL value

export class ProjectController {
    createProject = async (req: Request, res: Response) => {
        const project: Project = req.body.project;
        try {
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
                    event_type: DiscoveryEnums.DAOEventType.PROJECT_CREATED,
                    event_context: DiscoveryEnums.DAOEventContext.PROJECT,
                };
                await axios.post(`${process.env.SERVICE_DISCOVERY}/events/dao/create`, {
                    event: daoEvent,
                });

                // Store the project data in Redis with a TTL
                await redis.setex(`project:${project.project_id}`, TTL, JSON.stringify(projectResponse));
            }

            res.status(201).send({ message: 'Project created successfully', data: projectResponse! });
        } catch (err: any) {
            if (err.response) {
                // If DB write fails, remove the cache entry
                await redis.del(`project:${project.project_id}`);
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while creating a project', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateProject = async (req: Request, res: Response) => {
        const project: Project = req.body.project;
        try {
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/update`, {
                project: project,
            });

            if (project.poc_member_id) {
                await axios.post(`${process.env.SERVICE_PROJECT}/access/add/formember`, {
                    member_id: project.poc_member_id,
                    project_id: project.project_id,
                    access: AccessEnums.ProjectAccessType.MANAGE_PROJECT,
                });
            }

            // Update the project data in Redis
            await redis.setex(`project:${project.project_id}`, TTL, JSON.stringify(result.data));

            res.status(201).send({ message: 'Project updated successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                // If DB write fails, remove the cache entry
                await redis.del(`project:${project.project_id}`);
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
            // Try to get the projects from Redis
            let projects = await redis.get('projects');

            if (!projects) {
                // If the projects are not available in Redis, fetch them from the database
                const result = await axios.get(`${process.env.SERVICE_PROJECT}/project/getall`);

                // Store the projects in Redis for future requests
                await redis.setex('projects', TTL, JSON.stringify(result.data));

                projects = result.data;
            } else {
                // Parse the projects data from Redis
                projects = JSON.parse(projects);
            }

            res.status(200).send({ message: 'Projects fetched successfully', data: projects });
        } catch (err: any) {
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del('projects');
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
            // Try to get the project data from Redis
            let projectResponseString = await redis.get(`project:${req.params.projectId}`);
            let projectResponse: ProjectResponse | null = null;
            let projectAccess: any;

            if (!projectResponseString) {
                // If the project is not available in Redis, fetch it from the database
                const result = await axios.get(`${process.env.SERVICE_PROJECT}/project/${req.params.projectId}`);
                projectAccess = await axios.get(
                    `${process.env.SERVICE_PROJECT}/access/listbyprojectid/${req.params.projectId}`
                );

                const memberAccess = res.locals.projectAccess;
                projectResponse = { ...result.data };
                if (projectResponse) {
                    projectResponse.tasks = [];
                }

                const project: Project = result.data;
                const memberList = await bulkMemberMap(project.contributors!);
                if (projectResponse) {
                    projectResponse.contributor_list = memberList;
                    projectResponse.access = memberAccess;
                }

                if (project.poc_member_id) {
                    const result = await mapMemberToUsername(project.poc_member_id);
                    if (result) {
                        const poc_member: IMember = {
                            member_id: result.member_id,
                            username: result.username,
                            profile_picture: result.profile_picture,
                            name: result.name,
                        };
                        if (projectResponse) {
                            projectResponse.poc_member = poc_member;
                        }
                    } else {
                        const poc_member: IMember = {
                            member_id: project.poc_member_id,
                            username: 'Unknown',
                            profile_picture: '',
                            name: 'Unknown',
                        };
                        if (projectResponse) {
                            projectResponse.poc_member = poc_member;
                        }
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
                        if (projectResponse) {
                            projectResponse.captain_member = captain;
                        }
                    } else {
                        const captain: IMember = {
                            member_id: project.captain,
                            username: 'Unknown',
                            profile_picture: '',
                            name: 'Unknown',
                        };
                        if (projectResponse) {
                            projectResponse.captain_member = captain;
                        }
                    }
                }

                // Store the project data in Redis with a TTL
                await redis.setex(`project:${req.params.projectId}`, TTL, JSON.stringify(projectResponse));
            } else {
                // Parse the project data from Redis
                projectResponse = JSON.parse(projectResponseString as string);
            }

            const data = {
                project: projectResponse,
                project_access: projectAccess.data,
            };
            res.status(200).send({ message: 'Project fetched successfully', data: data });
        } catch (err: any) {
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del(`project:${req.params.projectId}`);
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching project', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getProjectByMemberDAO = async (req: Request, res: Response) => {
        try {
            const memberId: string = req.body.member_id;
            const daos: DAODetail[] = req.body.daos;
            const key = `project:${memberId}:${JSON.stringify(daos)}`;

            // Try to get the projects from Redis
            const cachedProjects = await redis.get(key);
            let projectResponses: ProjectResponse[] = cachedProjects ? JSON.parse(cachedProjects) : null;

            if (!projectResponses) {
                // If the projects are not available in Redis, fetch them from the database
                const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/bymemberdao`, {
                    member_id: memberId,
                    daos: daos,
                });
                const projects = result.data.projects;

                projectResponses = [];
                let memberList: IMember[] = [];

                if (projects) {
                    const depMap = await getDepartments(projects);
                    for (const project of projects) {
                        const res = await axios.post(`${process.env.SERVICE_JOB}/job/total_jobs_posted`, {
                            dao_id: project.link_id,
                            project_id: project.project_id,
                        });
                        const daoAccess = await getMemberAccessForDAO(memberId, project.link_id);
                        let highestAccess = getVisibilityAccessLevel(
                            daoAccess,
                            project.access,
                            project.visibility,
                            project.project_type
                        );
                        highestAccess =
                            highestAccess === 'manage_dao' || highestAccess === 'manage_project'
                                ? AccessEnums.AccessType.MANAGE_PROJECT
                                : highestAccess;

                        if (project.contributors.length > 0) {
                            memberList = await bulkMemberMap(project.contributors!);
                        }
                        if (highestAccess !== 'hidden') {
                            projectResponses.push({
                                ...project,
                                total_jobs_posted: res.data.total_jobs_posted,
                                access: highestAccess,
                                tasks: [],
                                contributor_list: memberList,
                            });
                        }
                    }
                    projectResponses = projectResponses.map((project: any) => {
                        project.department = depMap.get(project.department) || '';
                        return project;
                    });

                    // Store the result in Redis for future requests
                    await redis.setex(key, TTL, JSON.stringify(projectResponses));
                }
            }
            return res.status(200).send({ message: 'Projects fetched successfully', data: projectResponses });
        } catch (err: any) {
            console.log(err);
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del(`project:${req.body.member_id}:${JSON.stringify(req.body.daos)}`);
                return res.status(err.response.status).send({
                    message: 'Something went wrong while fetching projects',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getProjectByMember = async (req: Request, res: Response) => {
        try {
            const memberId: string = req.body.member_id;
            const daos: DAODetail[] = req.body.daos;
            const key = `projectByMember:${memberId}:${JSON.stringify(daos)}`;

            // Try to get the projects from Redis
            const cachedProjects = await redis.get(key);
            let projectResponses: ProjectResponse[] = cachedProjects ? JSON.parse(cachedProjects) : null;

            if (!projectResponses) {
                const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/bymember`, {
                    member_id: memberId,
                    daos: daos,
                });

                const projects = result.data.projects;
                projectResponses = [];
                let memberList: IMember[] = [];

                if (projects) {
                    const depMap = await getDepartments(projects);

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
                                ? AccessEnums.AccessType.MANAGE_PROJECT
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
                    projectResponses = projectResponses.map((project: any) => {
                        project.department = depMap.get(project.department) || '';
                        return project;
                    });

                    // Store the result in Redis for future requests
                    await redis.setex(key, TTL, JSON.stringify(projectResponses));
                }
            }

            return res.status(200).send({ message: 'Projects fetched successfully', data: projectResponses });
        } catch (err: any) {
            console.log(err);
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del(`projectByMember:${req.body.member_id}:${JSON.stringify(req.body.daos)}`);
                return res.status(err.response.status).send({
                    message: 'Something went wrong while fetching projects',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getByLinkId = async (req: Request, res: Response) => {
        const page: string = req.query.page ? (req.query.page as string) : '1';
        const limit = 10;
        const offset = (parseInt(page) - 1) * limit;
        const key = `project:${req.params.linkId}:${page}:${limit}`;
        try {
            // Try to get the data from Redis
            const cachedData = await redis.get(key);
            let projectResponses: ProjectResponse[] = cachedData ? JSON.parse(cachedData) : null;

            if (!projectResponses) {
                // Fetch data from the database when cache does not exist
                const result = await axios.post(
                    `${process.env.SERVICE_PROJECT}/project/bylinkid/${req.params.linkId}`,
                    {
                        limit: limit,
                        offset: offset,
                    }
                );

                const projects: Project[] = result.data.projects;
                projectResponses = [];

                for (const project of projects) {
                    let projectResponse: ProjectResponse = { ...project };
                    const memberList = await bulkMemberMap(project.contributors!);
                    projectResponse.contributor_list = memberList;
                    projectResponse.tasks = [];
                    projectResponses.push(projectResponse);
                }

                // Store the result in Redis for future requests
                await redis.setex(
                    key,
                    TTL,
                    JSON.stringify({ message: 'Projects fetched successfully', data: { projects: projectResponses } })
                );
            }

            return res
                .status(200)
                .send({ message: 'Projects fetched successfully', data: { projects: projectResponses } });
        } catch (err: any) {
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del(`project:${req.params.linkId}:${req.query.page}:${limit}`);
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
            const projectId: string = req.params.projectId;
            const daoId: string = req.headers.daoid as string;
            const result = await axios.delete(`${process.env.SERVICE_PROJECT}/project/${projectId}`);

            if (result.status === 200) {
                const daoEvent: DAOEvent = {
                    dao_id: daoId,
                    event_type: DiscoveryEnums.DAOEventType.PROJECT_DELETED,
                    event_context: DiscoveryEnums.DAOEventContext.PROJECT,
                };
                await axios.post(`${process.env.SERVICE_DISCOVERY}/events/dao/create`, {
                    event: daoEvent,
                });

                // Delete the project data from Redis
                await redis.del(`project:${projectId}`);
            }
            res.status(200).send({ message: 'Project deleted successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while deleting project',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    listTags = async (req: Request, res: Response) => {
        try {
            // Try to get the tags from Redis
            let tags = await redis.get('tags');

            if (!tags) {
                // If the tags are not available in Redis, fetch them from the database
                const result = await axios.get(`${process.env.SERVICE_PROJECT}/tag/list`);

                // Store the tags in Redis for future requests
                tags = result.data;
                await redis.setex('tags', TTL, JSON.stringify(tags));
            } else {
                // Parse the tags data from Redis
                tags = JSON.parse(tags);
            }

            res.status(200).send({ message: 'Tags fetched successfully', data: tags });
        } catch (err: any) {
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del('tags');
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

            // Invalidate cache for the project to reflect new github link
            await redis.del(`project:${req.body.project_id}`);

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

            const projectId = req.params.projectId;
            const key = `contributor:${projectId}`;

            // Try to get the contributors from Redis
            const cachedContributors = await redis.get(key);
            let contributors = cachedContributors ? JSON.parse(cachedContributors) : null;

            if (!contributors) {
                const result = await axios.get(`${process.env.SERVICE_PROJECT}/project/contributor/${projectId}`);

                const taskCount: IContributor = result.data;
                const memberIds = Object.keys(result.data);
                const memberList = await bulkMemberMap(memberIds);
                contributors = memberList.map((m: any) => {
                    // todo: fix datatype here
                    return {
                        member_id: m.member_id,
                        name: m.name,
                        username: m.username,
                        profile_picture: m.profile_picture,
                        task_count: taskCount[m.member_id],
                    };
                });

                // Store the result in Redis for future requests
                await redis.setex(key, TTL, JSON.stringify(contributors));
            }

            res.status(200).send({ message: 'Contributors fetched successfully', data: contributors });
        } catch (err: any) {
            console.log(err);
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del(`contributor:${req.params.projectId}`);
                return res.status(err.response.status).send({
                    message: 'Something went wrong while fetching contributors',
                    error: err.response.data,
                });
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

            // Delete the cached project in Redis after successful UPDATE operation
            await redis.del(`project:${project_id}`);

            res.status(200).send({ message: 'Project columns updated successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                // If DB write fails, remove the cache entry
                await redis.del(`project:${req.body.projectId}`);
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating project columns', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateProjectCompleted = async (req: Request, res: Response) => {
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
                // Update the project data in Redis
                const project = await redis.get(`project:${projectId}`);
                if (project) {
                    const projectData: ProjectResponse = JSON.parse(project);
                    projectData.completed = completed === 'TRUE'; // Convert to boolean, considering that ‘completed’ is passed as a string "true" or "false"
                    await redis.setex(`project:${projectId}`, TTL, JSON.stringify(projectData));
                }

                const daoEvent: DAOEvent = {
                    dao_id: daoId,
                    event_type: DiscoveryEnums.DAOEventType.PROJECT_COMPLETED,
                    event_context: DiscoveryEnums.DAOEventContext.PROJECT,
                };
                await axios.post(`${process.env.SERVICE_DISCOVERY}/events/dao/create`, {
                    event: daoEvent,
                });
            }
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

            // Get existing project data from Redis
            const cachedProject = await redis.get(`project:${project_id}`);

            if (cachedProject) {
                // Update the project visibility in the cache
                const project = JSON.parse(cachedProject) as ProjectResponse;
                project.visibility = visibility as Visibility;
                await redis.setex(`project:${project_id}`, TTL, JSON.stringify(project));
            }

            res.status(200).send({ message: 'Project visibility updated successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                // If DB write fails, remove the cache entry
                await redis.del(`project:${req.body.projectId}`);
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
            const daoId = req.params.daoId;
            let workProgress = await redis.get(`workprogress:${daoId}`);

            if (!workProgress) {
                // If work progress is not available in Redis, fetch it from the database
                const result = await axios.get(`${process.env.SERVICE_PROJECT}/project/workprogress/${daoId}`);
                workProgress = result.data;

                // Store work progress in Redis for future requests with a TTL
                await redis.setex(`workprogress:${daoId}`, TTL, JSON.stringify(workProgress));
            } else {
                // Parse the work progress data from Redis
                workProgress = JSON.parse(workProgress);
            }

            res.status(200).send({ message: 'Work progress fetched successfully', data: workProgress });
        } catch (err: any) {
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del(`workprogress:${req.params.daoId}`);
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

            // TODO: Check how to use redis here as no project_id is passed

            // Invalidate the cache of this member's projects
            // the key format is `projects:memberId`??
            // const key = `projects:${member_id}`;
            // await redis.del(key);

            res.status(200).send({ message: 'Invite added successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                // TODO: Check how to use redis here as no project_id is passed

                // If DB write fails, we are simply logging it here,
                // as the cache invalidation doesn't hamper our main task and can be retried later
                // console.log('Cache invalidation failed for', `projects:${req.params.memberId}`);
                return res.status(err.response.status).send({
                    message: 'Something went wrong while adding invite',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getInvestmentProjectForDAO = async (req: Request, res: Response) => {
        try {
            const daoId = req.params.daoId;
            const key = `investment_project:${daoId}`;

            // Try to get the investment project from Redis
            const cachedInvestmentProject = await redis.get(key);
            let investmentProject = cachedInvestmentProject ? JSON.parse(cachedInvestmentProject) : null;

            if (!investmentProject) {
                const result = await axios.get(`${process.env.SERVICE_PROJECT}/project/investment/${daoId}`);
                investmentProject = result.data;

                // Store the investment project data in Redis with a TTL
                await redis.setex(key, TTL, JSON.stringify(investmentProject));
            }

            res.status(200).send({ message: 'Investment project fetched successfully', data: investmentProject });
        } catch (err: any) {
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del(`investment_project:${req.params.daoId}`);
                return res.status(err.response.status).send({
                    message: 'Something went wrong while fetching investment project',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updatePinnedProject = async (req: Request, res: Response) => {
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

            // Invalidate related cache
            const daosKeys = await redis.keys(`project:${updated_by}:*`);
            if (daosKeys.length > 0) {
                await redis.del(...daosKeys);
            }

            if (pinned && result.data.updated) {
                return res.status(200).send({ message: 'Project pinned updated successfully', data: result.data });
            } else if (!pinned && result.data.updated) {
                return res.status(200).send({ message: 'Project pinned updated successfully', data: result.data });
            } else if (pinned && !result.data.updated) {
                return res.status(400).send({ message: 'Cannot pin more than 4 projects', data: result.data });
            } else {
                return res.status(400).send({ message: 'Cannot unpin project', data: result.data });
            }
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while updating project pinned',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    archiveProject = async (req: Request, res: Response) => {
        const project_id: string = req.body.projectId;
        const is_archived: boolean = req.body.archived;
        const updated_by: string = req.body.updatedBy;
        try {
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/archive`, {
                project_id,
                is_archived,
                updated_by,
            });

            // If the project is archived or unarchived successfully, delete it from Redis since the state has changed
            await redis.del(`project:${project_id}`);

            res.status(201).send({ message: 'Project archive updated successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                // If DB write fails, remove the cache entry
                await redis.del(`project:${project_id}`);
                return res
                    .status(err.response.status)
                    .send({ message: 'Error while archiving project', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getArchivedProjectByMemberDAO = async (req: Request, res: Response) => {
        try {
            const memberId: string = req.body.member_id;
            const daos: DAODetail[] = req.body.daos;
            const key = `archived_project:${memberId}:${JSON.stringify(daos)}`;

            // Try to get the projects from Redis
            const cachedProjects = await redis.get(key);
            let projectResponses: ProjectResponse[] = cachedProjects ? JSON.parse(cachedProjects) : null;

            if (!projectResponses) {
                // If the projects are not available in Redis, fetch them from the database
                const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/bymemberdao/archive`, {
                    member_id: memberId,
                    daos: daos,
                });

                const projects = result.data.projects;
                projectResponses = [];
                let memberList: IMember[] = [];

                if (projects) {
                    const depMap = await getDepartments(projects);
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
                                ? AccessEnums.AccessType.MANAGE_PROJECT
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
                    projectResponses = projectResponses.map((project: any) => {
                        project.department = depMap.get(project.department) || '';
                        return project;
                    });

                    // Store the result in Redis for future requests
                    await redis.setex(key, TTL, JSON.stringify(projectResponses));
                }
            }

            return res.status(200).send({ message: 'Projects fetched successfully', data: projectResponses });
        } catch (err: any) {
            console.log(err);
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del(`archived_project:${req.body.member_id}:${JSON.stringify(req.body.daos)}`);
                return res.status(err.response.status).send({
                    message: 'Something went wrong while fetching projects',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
