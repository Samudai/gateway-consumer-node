import { Form } from '@samudai_xyz/gateway-consumer-types';
import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import { redis } from '../../config/redisConfig';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';

export class FormController {
    createForm = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const form: Form = req.body.form;
            const response = await axios.post(`${process.env.SERVICE_FORMS}/deal/questions/create`, {
                form,
            });

            // Invalidate cache
            try {
                await redis.del(`form:id:${form.form_id}`);
            } catch (err) {
                console.error('Redis error:', err);
            }

            new CreateSuccess(res, 'Form', response);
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

            // Invalidate cache
            try {
                await redis.del(`form:id:${form.form_id}`);
            } catch (err) {
                console.error('Redis error:', err);
            }

            new UpdateSuccess(res, 'Form', response);
        } catch (err: any) {
            next(new ErrorException(err, 'Form update failed!'));
        }
    };

    getForm = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_id = req.params.daoId;
            const cacheKey = `form:id:${dao_id}`;

            // Try to fetch the result from cache
            let cachedResult;
            try {
                cachedResult = await redis.get(cacheKey);
            } catch (err) {
                console.error('Redis error:', err);
            }

            if (cachedResult) {
                // If the result is in the cache, parse it and return it
                return new FetchSuccess(res, 'Form', JSON.parse(cachedResult));
            }

            // If the result is not in the cache, make the request
            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/questions/${dao_id}`);

            // Store the result in the cache for future use
            try {
                await redis.setex(cacheKey, 60 * 60, JSON.stringify(response)); // Cache for 1 hour
            } catch (err) {
                console.error('Redis error:', err);
            }

            new FetchSuccess(res, 'Form', response);
        } catch (err: any) {
            next(new ErrorException(err, 'Form fetch failed!'));
        }
    };

    deleteForm = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const form_id = req.params.formId;
            const response = await axios.delete(`${process.env.SERVICE_FORMS}/deal/questions/${form_id}`);

            // Invalidate cache
            try {
                await redis.del(`form:id:${form_id}`);
            } catch (err) {
                console.error('Redis error:', err);
            }

            new DeleteSuccess(res, 'Form', response);
        } catch (err: any) {
            next(new ErrorException(err, 'Form deletion failed!'));
        }
    };

    getSupportQuestions = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const cacheKey = `support:questions`;

            let cachedResult;
            try {
                cachedResult = await redis.get(cacheKey);
            } catch (err) {
                console.error('Redis error:', err);
            }

            if (cachedResult) {
                return new FetchSuccess(res, 'Support Questions', JSON.parse(cachedResult));
            }

            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/questions/support`);

            try {
                await redis.setex(cacheKey, 60 * 60, JSON.stringify(response)); // Cache for 1 hour
            } catch (err) {
                console.error('Redis error:', err);
            }

            new FetchSuccess(res, 'Support Questions', response);
        } catch (err: any) {
            next(new ErrorException(err, 'Form fetch failed!'));
        }
    };
}
