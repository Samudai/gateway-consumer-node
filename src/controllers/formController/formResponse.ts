import axios from 'axios';
import { Request, Response } from 'express';
import { FormResponse } from './utils/types';

export class FormResponseController {
    createResponse = async (req: Request, res: Response) => {
        try {
            const formResponse: FormResponse = req.body.formResponse;
            const response = await axios.post(`${process.env.SERVICE_FORMS}/deal/response/create`, {
                response: formResponse,
            });
            return res.status(200).send({
                message: 'Response created successfully',
                data: response.data,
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
            const response_id = req.params.responseId;
            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/response/${response_id}`);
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
