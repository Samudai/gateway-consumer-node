import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { LinkType, ProjectType, Visibility } from '../projectController/utils/enums';
import { Project } from '../projectController/utils/types';
import { Form } from './utils/types';

export class FormController {
    /**
     * POST /api/form/deal/create
     * @summary createForm
     * @tags form
     * @security BasicAuth
     * @param {Form} request.body.required
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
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

    /**
     * POST /api/form/deal/update
     * @summary updateForm
     * @tags form
     * @security BasicAuth
     * @param {Form} request.body.required
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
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

    /**
     * GET /api/form/deal/get/dao/{daoId}
     * @summary getFormByDAO
     * @tags form
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getFormByDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_id = req.params.daoId;
            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/questions/bydao/${dao_id}`);
            return new CreateSuccess(res, 'Form by DAO', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Form fetch failed!'));
        }
    };

    /**
     * DELETE /api/form/deal/delete/{formId}
     * @summary deleteForm
     * @tags form
     * @security BasicAuth
     * @param {string} formId.path - Enter a formId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteForm = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const form_id = req.params.formId;
            const response = await axios.delete(`${process.env.SERVICE_FORMS}/deal/questions/${form_id}`);
            return new DeleteSuccess(res, 'Form', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Form deletion failed!'));
        }
    };

    /**
     * GET /api/form/deal/get/{formId}
     * @summary getFormById
     * @tags form
     * @security BasicAuth
     * @param {string} formId.path - Enter a formId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getFormById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const form_id = req.params.formId;
            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/questions/${form_id}`);
            return new FetchSuccess(res, 'Form by ID', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Form fetch failed!'));
        }
    };

    /**
     * GET /api/form/deal/support
     * @summary getSupportQuestions
     * @tags form
     * @security BasicAuth
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getSupportQuestions = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/questions/support`);
            return new FetchSuccess(res, 'Support Questions', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'SUPPORT QUESTIONS fetch failed!'));
        }
    };
}
