import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import { parseJsonSourceFileConfigFileContent } from 'typescript';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../helper/SuccessHandler';
import { bulkMemberMap } from '../../lib/memberUtils';
import { ProjectAccess, ProjectAccessResponse } from './utils/types';

export class ProjectAccessController {
    createProjectAccess = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const projectAccess: ProjectAccess[] = req.body.projectAccess;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/access/create`, {
                access: projectAccess,
            });
            next(new CreateSuccess(result, 'PROJECT ACCESS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a project access'));
        }
    };

    getProjectAccessForProjectId = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const projectId = req.params.projectId;
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/access/listbyprojectid/${projectId}`);
            let projectAccessResponse: ProjectAccessResponse[] = [];
            const projectAccess: ProjectAccess[] = result.data;

            for (const access of projectAccess) {
                const members = await bulkMemberMap(access.members);
                projectAccessResponse.push({
                    ...access,
                    members,
                });
            }
            next(new FetchSuccess(projectAccessResponse, 'PROJECT ACCESS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a project access for project id'));
        }
    };

    getProjectAccessForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id: string = req.body.memberId;
            const project_id: string = req.body.projectId;
            const roles: string[] = req.body.roles;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/access/bymemberid`, {
                member_id,
                project_id,
                roles,
            });
            next(new FetchSuccess(result, 'PROJECT ACCESS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a project access for member'));
        }
    };

    updateProjectAccess = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const projectAccess: ProjectAccess[] = req.body.projectAccess;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/access/update`, {
                access: projectAccess,
            });
            next(new UpdateSuccess(result, 'PROJECT ACCESS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating a project access'));
        }
    };

    deleteProjectAccess = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const projectId = req.params.projectId;
            const result = await axios.delete(`${process.env.SERVICE_PROJECT}/access/delete/${projectId}`);
            next(new DeleteSuccess(result, 'PROJECT ACCESS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting a project access'));
        }
    };

    updateProjectAccessVisbility = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const projectAccess: ProjectAccess[] = req.body.projectAccess;
            const visibility: string = req.body.visibility;
            const project_id: string = req.body.projectId;
            const updated_by = req.body.updatedBy;

            const visibiltyResult = await axios.post(`${process.env.SERVICE_PROJECT}/project/update/visibility`, {
                visibility: visibility,
                project_id: project_id,
                updated_by: updated_by,
            });

            const projectAccessResult = await axios.post(`${process.env.SERVICE_PROJECT}/access/update`, {
                access: projectAccess,
            });

            next(new UpdateSuccess(projectAccessResult, 'PROJECT ACCESS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a project access'));
        }
    };
}
