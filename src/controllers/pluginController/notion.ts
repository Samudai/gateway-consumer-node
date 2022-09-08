import { Request, Response } from 'express';
import { auth, getAllDatabase, getDatabase, getDatabaseProperties, getPages } from '../../lib/notion';
import { createProjectFromNotion, createTaskFromNotion } from '../../lib/project';
import { CreateNotionTaskParam, Property } from './utils/types';
export class NotionController {
    serviceNotion = `${process.env.SERVICE_PLUGIN}/plugins/notion`;

    auth = async (req: Request, res: Response) => {
        try {
            const member_id: string = req.body.member_id;
            const code: string = req.body.code;
            const result = await auth(member_id, code);
            res.status(200).send({
                message: 'Github Auth successful',
                data: result,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Github Auth failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from github',
                    error: JSON.stringify(err.request),
                });
            }
        }
    }

    getAllDatabase = async (req: Request, res: Response) => {
        try {
            const member_id: string = req.body.member_id;
            const result = await getAllDatabase(member_id);
            res.status(200).send({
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
                    error: JSON.stringify(err.request),
                });
            }
        }
    }

    getDatabaseProperties = async (req: Request, res: Response) => {
        try {
            const member_id = req.body.member_id;
            const database_id = req.body.database_id;
            const result = await getDatabaseProperties(member_id, database_id);
            res.status(200).send({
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
                    error: JSON.stringify(err.request),
                });
            }
        }
    }

    importDatabase = async (req: Request, res: Response) => {
        try {
            const member_id: string = req.body.member_id;
            const database_id: string = req.body.database_id;
            const dao_id: string = req.body.dao_id;
            const property: Property = req.body.property;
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
            }
            const result = await createTaskFromNotion(params, pages);
            res.status(200).send({
                message: 'Import notion database successful',
                data: result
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
                    error: JSON.stringify(err.request),
                });
            }
        }
    }
}
