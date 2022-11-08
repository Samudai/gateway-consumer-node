import axios from 'axios';
import { Request, Response } from 'express';
import { LinkType, ProjectType, Visibility } from '../projectController/utils/enums';
import { Project } from '../projectController/utils/types';
import { Form } from './utils/types';

export class FormController {
    createForm = async (req: Request, res: Response) => {
        try {
            const form: Form = req.body.form;
            const response = await axios.post(`${process.env.SERVICE_FORMS}/deal/questions/create`, {
                form,
            });

            console.log(response.data);

            const form_id = response.data.form_id;

            if (response.status === 200) {
                const project: Project = {
                    link_id: form.dao_id,
                    type: LinkType.DAO,
                    project_type: ProjectType.INVESTMENT,
                    title: 'Investment Board',
                    description: 'Investment Board',
                    visibility: Visibility.PRIVATE,
                    created_by: form.created_by,
                    completed: false,
                    pinned: true,
                };

                const projectResult = await axios.post(`${process.env.SERVICE_PROJECT}/project/create`, {
                    project,
                });
            }

            form.form_id = form_id;

            return res.status(200).send({
                message: 'Form created successfully',
                data: form,
            });
        } catch (err: any) {
            console.log(err);
            if (err.response) {
                return res.status(400).send({
                    message: 'Form creation failed!',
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

    updateForm = async (req: Request, res: Response) => {
        try {
            const form: Form = req.body.form;
            const response = await axios.post(`${process.env.SERVICE_FORMS}/deal/questions/update`, {
                form,
            });
            return res.status(200).send({
                message: 'Form updated successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Form update failed!',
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

    getFormByDAO = async (req: Request, res: Response) => {
        try {
            const dao_id = req.params.daoId;
            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/questions/bydao/${dao_id}`);
            return res.status(200).send({
                message: 'Form fetched successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Form fetch failed!',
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

    deleteForm = async (req: Request, res: Response) => {
        try {
            const form_id = req.params.formId;
            const response = await axios.delete(`${process.env.SERVICE_FORMS}/deal/questions/${form_id}`);
            return res.status(200).send({
                message: 'Form deleted successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Form deletion failed!',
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

    getFormById = async (req: Request, res: Response) => {
        try {
            const form_id = req.params.formId;
            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/questions/${form_id}`);
            return res.status(200).send({
                message: 'Form fetched successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Form fetch failed!',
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

    getSupportQuestions = async (req: Request, res: Response) => {
        try {
            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/questions/support`);
            return res.status(200).send({
                message: 'Support questions fetched successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Support questions fetch failed!',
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
