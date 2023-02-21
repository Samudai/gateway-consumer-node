import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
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
            return new CreateSuccess(res, 'Form', form);
        } catch (err: any) {
            return next(new ErrorException(err, 'Form creation failed!'));
        }
    };

    updateForm = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const form: Form = req.body.form;
            const response = await axios.post(`${process.env.SERVICE_FORMS}/deal/questions/update`, {
                form,
            });
            return new UpdateSuccess(res, 'Form', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Form update failed!'));
        }
    };

    getFormByDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_id = req.params.daoId;
            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/questions/bydao/${dao_id}`);
            return new CreateSuccess(res, 'Form by DAO', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Form fetch failed!'));
        }
    };

    deleteForm = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const form_id = req.params.formId;
            const response = await axios.delete(`${process.env.SERVICE_FORMS}/deal/questions/${form_id}`);
            return new DeleteSuccess(res, 'Form', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Form deletion failed!'));
        }
    };

    getFormById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const form_id = req.params.formId;
            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/questions/${form_id}`);
            return new FetchSuccess(res, 'Form by ID', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Form fetch failed!'));
        }
    };

    getSupportQuestions = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/questions/support`);
            return new FetchSuccess(res, 'Support Questions', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'SUPPORT QUESTIONS fetch failed!'));
        }
    };
}
