import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { FileFolder, ProjectFile, TaskFile } from './utils/types';

export class FileController {
    /**
     * POST /api/folder/create
     * @summary createProjectFolders
     * @tags uploadProFile
     * @security BasicAuth
     * @param {FileFolder} request.body.required - FileFolder type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createProjectFolders = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const fileFolder: FileFolder = req.body.fileFolder;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/folder/create`, {
                folder: fileFolder,
            });
            return new CreateSuccess(res, 'Project Folder', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating project folder'));
        }
    };

    /**
     * GET /api/folder/{folderId}
     * @summary getProjectFolderById
     * @tags uploadProFile
     * @security BasicAuth
     * @param {string} folderId.path - Enter a folderId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getProjectFolderById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/folder/${req.params.folderId}`);
            return new FetchSuccess(res, 'Project Folder', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving project folder'));
        }
    };

    /**
     * GET /api/folder/byproject/{projectId}
     * @summary getProjectFileFolders
     * @tags uploadProFile
     * @security BasicAuth
     * @param {string} projectId.path - Enter a projectId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getProjectFileFolders = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/folder/byproject/${req.params.projectId}`);
            return new FetchSuccess(res, 'Project Folder', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving project folders'));
        }
    };

    /**
     * POST /api/folder/update
     * @summary updateProjectFolder
     * @tags uploadProFile
     * @security BasicAuth
     * @param {FileFolder} request.body.required - FileFolder type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateProjectFolder = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const fileFolder: FileFolder = req.body.fileFolder;
            const result = await axios.put(`${process.env.SERVICE_PROJECT}/folder/update`, {
                folder: fileFolder,
            });
            return new UpdateSuccess(res, 'Project Folder', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating project folder'));
        }
    };

    /**
     * DELETE /api/folder/{folderId}
     * @summary getProjectFileFolders
     * @tags uploadProFile
     * @security BasicAuth
     * @param {string} projectId.path - Enter a projectId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteProjectFolder = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_PROJECT}/folder/delete/${req.params.folderId}`);
            return new DeleteSuccess(res, 'Project Folder', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting project folder'));
        }
    };

    /**
     * POST /api/file/upload/project
     * @summary uploadProjectFile
     * @tags uploadProFile
     * @security BasicAuth
     * @param {ProjectFile} request.body.required - ProjectFile type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    uploadProjectFile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const project_file: ProjectFile = req.body.projectFile;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/projectfile/create`, {
                project_file,
            });
            return new CreateSuccess(res, 'Project File', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while uploading project file'));
        }
    };

    /**
     * GET /api/file/get/project/{folderId}
     * @summary getProjectFilesForFolder
     * @tags uploadProFile
     * @security BasicAuth
     * @param {string} folderId.path - Enter a folderId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getProjectFilesForFolder = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const folder_id: string = req.params.folderId;
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/projectfile/list/${folder_id}`);
            return new FetchSuccess(res, 'Project Files', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching files'));
        }
    };

    /**
     * DELETE /api/file/delete/project/{projectFileId}
     * @summary deleteProjectFile
     * @tags uploadProFile
     * @security BasicAuth
     * @param {string} projectFileId.path - Enter a projectFileId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteProjectFile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const project_file_id: string = req.params.projectFileId;
            const result = await axios.delete(`${process.env.SERVICE_PROJECT}/projectfile/${project_file_id}`);
            return new DeleteSuccess(res, 'Project File', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting file'));
        }
    };

    /**
     * POST /api/file/upload/task
     * @summary uploadTaskFile
     * @tags uploadProFile
     * @security BasicAuth
     * @param {TaskFile} request.body.required - TaskFile type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    uploadTaskFile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const task_file: TaskFile = req.body.taskFile;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/taskfile/create`, {
                task_file,
            });
            return new CreateSuccess(res, 'Task File', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while uploading file'));
        }
    };

    /**
     * GET /api/file/get/task/{taskId}
     * @summary getTaskFile
     * @tags uploadProFile
     * @security BasicAuth
     * @param {string} taskId.path - Enter a taskId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getTaskFile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const task_id: string = req.params.taskId;
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/taskfile/${task_id}`);
            return new FetchSuccess(res, 'Task File', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching file'));
        }
    };

    /**
     * DELETE /api/file/delete/task/{taskFileId}
     * @summary deleteTaskFile
     * @tags uploadProFile
     * @security BasicAuth
     * @param {string} taskFileId.path - Enter a taskFileId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteTaskFile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const task_file_id: string = req.params.taskFileId;
            const result = await axios.delete(`${process.env.SERVICE_PROJECT}/taskfile/${task_file_id}`);
            return new DeleteSuccess(res, 'Task File', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting file'));
        }
    };
}
