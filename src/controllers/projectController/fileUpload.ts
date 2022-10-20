import axios from 'axios';
import { Response, Request } from 'express';
import { Project, ProjectFile, TaskFile } from './utils/types';

export class FileController {
    uploadProjectFile = async (req: Request, res: Response) => {
        try {
            const project_file: ProjectFile = req.body.projectFile;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/projectfile/create`, {
                project_file,
            });
            res.status(200).send({
                message: 'File uploaded successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while adding file ', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getProjectFile = async (req: Request, res: Response) => {
        try {
            const project_id: string = req.params.projectId;
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/projectfile/${project_id}`);
            res.status(200).send({
                message: 'File fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching file ', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    deleteProjectFile = async (req: Request, res: Response) => {
        try {
            const project_file_id: string = req.params.projectFileId;
            const result = await axios.delete(`${process.env.SERVICE_PROJECT}/projectfile/${project_file_id}`);
            res.status(200).send({
                message: 'File deleted successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while deleting file ', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    uploadTaskFile = async (req: Request, res: Response) => {
        try {
            const task_file: TaskFile = req.body.taskFile;
            const result = await axios.post(`${process.env.SERVICE_PROJECT}/taskfile/create`, {
                task_file,
            });
            res.status(200).send({
                message: 'File uploaded successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while adding file ', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getTaskFile = async (req: Request, res: Response) => {
        try {
            const task_id: string = req.params.taskId;
            const result = await axios.get(`${process.env.SERVICE_PROJECT}/taskfile/${task_id}`);
            res.status(200).send({
                message: 'File fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching file ', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    deleteTaskFile = async (req: Request, res: Response) => {
        try {
            const task_file_id: string = req.params.taskFileId;
            const result = await axios.delete(`${process.env.SERVICE_PROJECT}/taskfile/${task_file_id}`);
            res.status(200).send({
                message: 'File deleted successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while deleting file ', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
