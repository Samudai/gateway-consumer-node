import { Request, Response } from 'express';
import { auth, getAllDatabase, getDatabase, getDatabaseProperties, importDatabase } from '../../lib/notion';
import { createProjectFromNotion, createTaskFromNotion } from '../../lib/project';
export class NotionController {
    serviceNotion = `${process.env.SERVICE_PLUGIN}/plugins/notion`;

    auth = async (req: Request, res: Response) => {
        try {
            const member_id = req.body.member_id;
            const code = req.body.code;
            const result = auth(member_id, code);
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
            const member_id = req.body.member_id;
            const result = getAllDatabase(member_id);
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
            const result = getDatabaseProperties(member_id, database_id);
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
            const member_id = req.body.member_id;
            const database_id = req.body.database_id;
            const dao_id = req.body.dao_id;
            const property = req.body.property;

            const database = getDatabase(member_id, database_id);
            const project_id = createProjectFromNotion(database, member_id, dao_id);
            const pages = importDatabase(member_id, database_id);
            const params = {
                member_id: member_id,
                database_id: database_id,
                dao_id: dao_id,
                property: property,
                project_id: project_id,
            }
            await createTaskFromNotion(params, pages);

        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Import database failed!',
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
}
