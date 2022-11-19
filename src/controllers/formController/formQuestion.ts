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
