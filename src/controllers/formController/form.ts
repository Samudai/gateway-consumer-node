import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../helper/SuccessHandler';
import { LinkType, ProjectType, Visibility } from '../projectController/utils/enums';
import { Project } from '../projectController/utils/types';
import { Form } from './utils/types';

export class FormController {
    createForm = async (req: Request, res: Response, next: NextFunction) => {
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
            new CreateSuccess(res, 'FORM', form);
        } catch (err: any) {
            next(new ErrorException(err, 'Form creation failed!'));
        }
    };

    updateForm = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const form: Form = req.body.form;
            const response = await axios.post(`${process.env.SERVICE_FORMS}/deal/questions/update`, {
                form,
            });
            new UpdateSuccess(res, 'FORM', response);
        } catch (err: any) {
            next(new ErrorException(err, 'Form update failed!'));
        }
    };

    getFormByDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_id = req.params.daoId;
            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/questions/bydao/${dao_id}`);
            new CreateSuccess(res, 'FORM', response);
        } catch (err: any) {
            next(new ErrorException(err, 'Form fetch failed!'));
        }
    };

    deleteForm = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const form_id = req.params.formId;
            const response = await axios.delete(`${process.env.SERVICE_FORMS}/deal/questions/${form_id}`);
            new DeleteSuccess(res, 'FORM', response);
        } catch (err: any) {
            next(new ErrorException(err, 'Form deletion failed!'));
        }
    };

    getFormById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const form_id = req.params.formId;
            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/questions/${form_id}`);
            new FetchSuccess(res, 'FORM', response);
        } catch (err: any) {
            next(new ErrorException(err, 'Form fetch failed!'));
        }
    };

    getSupportQuestions = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/questions/support`);
            new FetchSuccess(res, 'SUPPORT QUESTIONS', response);
            return res.status(200).send({
                message: 'Support questions fetched successfully',
                data: response.data,
            });
        } catch (err: any) {
            next(new ErrorException(err, 'SUPPORT QUESTIONS fetch failed!'));
        }
    };
}
