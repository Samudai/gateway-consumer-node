import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { bulkMemberMap } from '../../lib/memberUtils';
import { ProjectAccess, ProjectAccessResponse } from './utils/types';

export class ProjectAccessController {
    /**
     * POST /api/projectaccess/create
     * @summary createProjectAccess
     * @tags access
     * @security BasicAuth
     * @param {Array<ProjectAccess>} request.body.required - ProjectAccess type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createProjectAccess = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const projectAccess: ProjectAccess[] = req.body.projectAccess;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/access/create`, {
                access: projectAccess,
            });
            return new CreateSuccess(res, 'Project Access', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a Project Access'));
        }
    };

    /**
     * GET /api/projectaccess/get/{projectId}
     * @summary getProjectAccessForProjectId
     * @tags access
     * @security BasicAuth
     * @param {string} projectId.path - Enter a projectId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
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
            return new FetchSuccess(res, 'Project Access for project id', projectAccessResponse);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a Project Access for project id'));
        }
    };

    /**
     * A type
     * @typedef {object} Access
     * @property {string} memberId.required - The member id
     * @property {string} projectId.required - The project id
     * @property {array} roles - A value
     */

    /**
     * POST /api/projectaccess/get/bymember
     * @summary getProjectAccessForMember
     * @tags access
     * @security BasicAuth
     * @param {Access} request.body.required - Access type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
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
            return new FetchSuccess(res, 'Project Access for member', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a Project Access for member'));
        }
    };

    /**
     * POST /api/projectaccess/create
     * @summary updateProjectAccess
     * @tags access
     * @security BasicAuth
     * @param {Array<ProjectAccess>} request.body.required - ProjectAccess type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateProjectAccess = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const projectAccess: ProjectAccess[] = req.body.projectAccess;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/access/update`, {
                access: projectAccess,
            });
            return new UpdateSuccess(res, 'Project Access', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating a Project Access'));
        }
    };

    /**
     * DELETE /api/projectaccess/delete/{projectId}
     * @summary deleteProjectAccess
     * @tags access
     * @security BasicAuth
     * @param {string} projectId.path - Enter a projectId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteProjectAccess = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const projectId = req.params.projectId;
            const result = await axios.delete(`${process.env.SERVICE_PROJECT}/access/delete/${projectId}`);
            return new DeleteSuccess(res, 'Project Access', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a Project Access'));
        }
    };

    /**
     * POST /api/projectaccess/update/access
     * @summary updateProjectAccessVisbility
     * @tags access
     * @security BasicAuth
     * @param {Array<ProjectAccess>} request.body.required - ProjectAccess type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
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

            return new UpdateSuccess(res, 'Project Access Visibility', projectAccessResult);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating a Project Access Visibility'));
        }
    };
}
