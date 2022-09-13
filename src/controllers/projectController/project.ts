import axios from 'axios';
import { Request, Response } from 'express';
import { DAODetail, Project, ProjectResponse } from './utils/types';

export class ProjectController {
    createProject = async (req: Request, res: Response) => {
        try {
            const project: Project = req.body.project;
            let response: ProjectResponse;
            console.log('project', project);
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/create`, {
                project: project,
            });
            project.project_id = result.data.project_id;

            if (result.status === 200) {
                project.project_id = result.data.project_id;
                if (project.poc_member_id) {
                    const poc_member = await axios.post(
                        `${process.env.SERVICE_MEMBER}/member/:${project.poc_member_id}`
                    );
                    response = {
                        project_id: project.project_id,
                        link_id: project.link_id,
                        type: project.type,
                        title: project.title,
                        description: project.description,
                        visibility: project.visibility,
                        start_date: project.start_date,
                        end_date: project.end_date,
                        created_by: project.created_by,
                        updated_by: project.updated_by,
                        default: project.default,
                        department: project.department,
                        github_repos: project.github_repos,
                        poc_member: {
                            member_id: poc_member.data.member_id,
                            name: poc_member.data.name,
                        },
                    };
                } else {
                    const captain = await axios.post(`${process.env.SERVICE_MEMBER}/member/:${project.captain}`);
                    response = {
                        project_id: project.project_id,
                        link_id: project.link_id,
                        type: project.type,
                        title: project.title,
                        description: project.description,
                        visibility: project.visibility,
                        start_date: project.start_date,
                        end_date: project.end_date,
                        created_by: project.created_by,
                        updated_by: project.updated_by,
                        default: project.default,
                        department: project.department,
                        github_repos: project.github_repos,
                        captain: {
                            member_id: captain.data.member_id,
                            name: captain.data.name,
                        },
                    };
                }
            }
            res.status(201).send({ message: 'Project created successfully', data: project });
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
            const data = {
                project: result.data,
                projectAccess: projectAccess.data,
            };
            console.log(data);
            res.status(200).send({ message: 'Project fetched successfully', data: data });
        } catch (err: any) {
            console.log(err);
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

    getByLinkId = async (req: Request, res: Response) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/project/bylinkid/${req.params.linkId}`);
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
}
