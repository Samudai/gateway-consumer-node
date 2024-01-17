import { FileFolder, TaskFile } from '@samudai_xyz/gateway-consumer-types';
import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import { redis } from '../../config/redisConfig';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';

const TTL = 60; // Time to Live in seconds(here 1 minute)

export class FileController {
    createProjectFolders = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const fileFolder: FileFolder = req.body.fileFolder;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/folder/create`, {
                folder: fileFolder,
            });
            // Add created folder to cache
            await redis.setex(`project_folder${fileFolder.folder_id}`, TTL, JSON.stringify(result));
            new CreateSuccess(res, 'Project Folder', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while creating project folder'));
        }
    };

    getProjectFolderById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            let result;
            // check if project folder data is in cache
            const cachedProjectFolder = await redis.get(`project_folder${req.params.folderId}`);
            if (cachedProjectFolder) {
                // Parse the cached data
                result = JSON.parse(cachedProjectFolder);
                // Refresh the TTL
                await redis.expire(`project_folder${req.params.folderId}`, TTL);
            } else {
                // If not in cache, fetch from DB and add to cache
                result = await axios.get(`${process.env.SERVICE_PROJECT}/folder/${req.params.folderId}`);
                // Add to cache with TTL
                await redis.setex(`project_folder${req.params.folderId}`, TTL, JSON.stringify(result));
            }
            new FetchSuccess(res, 'Project Folder', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while retrieving project folder'));
        }
    };

    getProjectFileFolders = async (req: Request, res: Response, next: NextFunction) => {
        try {
            // Fetch data every time to ensure all folders are obtained
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/folder/byproject/${req.params.projectId}`);
            new FetchSuccess(res, 'Project Folder', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while retrieving project folders'));
        }
    };

    updateProjectFolder = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const fileFolder: FileFolder = req.body.fileFolder;
            let result;
            try {
                // Update DB
                result = await axios.put(`${process.env.SERVICE_PROJECT}/folder/update`, {
                    folder: fileFolder,
                });

                // Update cache
                await redis.setex(`project_folder${fileFolder.folder_id}`, TTL, JSON.stringify(result));
            } catch (err) {
                // If DB write fails, remove from cache
                await redis.del(`project_folder${fileFolder.folder_id}`);
                throw err; // Re-throw the error to be handled by the outer catch block
            }
            new UpdateSuccess(res, 'Project Folder', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while updating project folder'));
        }
    };

    deleteProjectFolder = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_PROJECT}/folder/delete/${req.params.folderId}`);
            // If DB deletion is successful, remove from cache
            await redis.del(`project_folder${req.params.folderId}`);
            new DeleteSuccess(res, 'Project Folder', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while deleting project folder'));
        }
    };

    getProjectFilesForFolder = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const folder_id: string = req.params.projectId;
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/projectfile/list/${folder_id}`);
            new FetchSuccess(res, 'Project Files', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while fetching files'));
        }
    };

    deleteProjectFile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const project_file_id: string = req.params.projectFileId;
            const result = await axios.delete(`${process.env.SERVICE_PROJECT}/projectfile/${project_file_id}`);
            new DeleteSuccess(res, 'Project File', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while deleting file'));
        }
    };

    uploadTaskFile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const task_file: TaskFile = req.body.taskFile;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/taskfile/create`, {
                task_file,
            });
            new CreateSuccess(res, 'Task File', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while uploading file'));
        }
    };

    getTaskFile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const task_id: string = req.params.taskId;
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/taskfile/${task_id}`);
            new FetchSuccess(res, 'Task File', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while fetching file'));
        }
    };

    deleteTaskFile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const task_file_id: string = req.params.taskFileId;
            const result = await axios.delete(`${process.env.SERVICE_PROJECT}/taskfile/${task_file_id}`);
            new DeleteSuccess(res, 'Task File', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while deleting file'));
        }
    };
}
