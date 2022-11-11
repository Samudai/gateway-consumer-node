import axios from 'axios';
import { Request, Response } from 'express';
import { DiscussionCategory } from '../discussionController/utils/enums';
import { Discussion } from '../discussionController/utils/types';
import { ResponseType } from '../projectController/utils/enums';
import { TaskFormResponse } from '../projectController/utils/types';
import { FormResponse } from './utils/types';

export class FormResponseController {
    magicNumber: number = 65536;
    createResponse = async (req: Request, res: Response) => {
        try {
            const formResponse: FormResponse = req.body.response;
            const daoId: string = req.body.daoId;
            const response = await axios.post(`${process.env.SERVICE_FORMS}/deal/response/create`, {
                response: formResponse,
            });

            const investment = await axios.get(`${process.env.SERVICE_PROJECT}/project/investment/${daoId}`);
            const projectId: string = investment.data.project_id;

            const getresponses = await axios.get(`${process.env.SERVICE_PROJECT}/response/allresponse/${projectId}`);
            const count: number = getresponses.data.total;

            const taskFormResponse: TaskFormResponse = {
                response_id: '',
                project_id: projectId,
                response_type: ResponseType.DEAL,
                mongo_object: response.data.response_id,
                title: formResponse.wallet,
                col: 1,
                position: (count + 1) * this.magicNumber,
            };

            const createResponse = await axios.post(`${process.env.SERVICE_PROJECT}/response/create`, {
                response: taskFormResponse,
            });

            const discussion: Discussion = {
                //discussion_id: '',
                dao_id: daoId,
                topic: `Response ${count + 1}`,
                category: DiscussionCategory.INVESTMENT,
                category_id: createResponse.data.response_id,
                closed: false,
            };

            const createDiscussion = await axios.post(`${process.env.SERVICE_DISCUSSION}/discussion/create`, {
                discussion,
            });

            const updateResponse = await axios.post(`${process.env.SERVICE_PROJECT}/response/update/discussion`, {
                response_id: createResponse.data.response_id,
                discussion_id: createDiscussion.data.discussion_id,
                title: 'Response ' + (count + 1),
            });

            return res.status(200).send({
                message: 'Response created successfully',
                data: {
                    response_id: response.data,
                    project_id: projectId,
                    discussion_id: createDiscussion.data,
                },
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Response creation failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from form',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    getFormResponse = async (req: Request, res: Response) => {
        try {
            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/response/${req.params.responseId}`);
            return res.status(200).send({
                message: 'Response fetched successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Response fetch failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from form',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    getFormResponseForForm = async (req: Request, res: Response) => {
        try {
            const form_id = req.params.formId;
            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/response/byform/${form_id}`);
            return res.status(200).send({
                message: 'Response fetched successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Response fetch failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from form',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    getResponseByDAOId = async (req: Request, res: Response) => {
        try {
            const daoId = req.params.daoId;

            const formResult = await axios.get(`${process.env.SERVICE_FORMS}/deal/questions/bydao/${daoId}`);
            const form_id = formResult.data.form.form_id;
            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/response/byform/${form_id}`);

            //console.log(response.data);
            return res.status(200).send({
                message: 'Response fetched successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Response fetch failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from form',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    deleteResponse = async (req: Request, res: Response) => {
        try {
            const response_id = req.params.responseId;
            const response = await axios.delete(`${process.env.SERVICE_FORMS}/deal/response/${response_id}`);
            return res.status(200).send({
                message: 'Response deleted successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Response delete failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from form',
                    error: JSON.stringify(err),
                });
            }
        }
    };
}
