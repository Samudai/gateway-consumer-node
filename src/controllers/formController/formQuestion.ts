import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../helper/SuccessHandler';
import { Form } from './utils/types';

export class FormController {
    createForm = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const form: Form = req.body.form;
            const response = await axios.post(`${process.env.SERVICE_FORMS}/deal/questions/create`, {
                form,
            });
            next(new CreateSuccess(response, 'FORM'));
        } catch (err: any) {
            next(new ErrorException(err, 'Form creation failed!'));
        }
    };

    updateForm = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const form: Form = req.body.form;
            const response = await axios.put(`${process.env.SERVICE_FORMS}/deal/questions/update`, {
                form,
            });
            next(new UpdateSuccess(response, 'FORM'));
        } catch (err: any) {
            next(new ErrorException(err, 'Form update failed!'));
        }
    };

    getForm = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_id = req.params.daoId;
            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/questions/${dao_id}`);
            next(new FetchSuccess(response, 'FORM'));
        } catch (err: any) {
            next(new ErrorException(err, 'Form fetch failed!'));
        }
    };

    deleteForm = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const form_id = req.params.formId;
            const response = await axios.delete(`${process.env.SERVICE_FORMS}/deal/questions/${form_id}`);
            next(new DeleteSuccess(response, 'FORM'));
        } catch (err: any) {
            next(new ErrorException(err, 'Form deletion failed!'));
        }
    };
}
