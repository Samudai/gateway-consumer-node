import { Form, Project, ProjectEnums } from '@samudai_xyz/gateway-consumer-types';
import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import { redis } from '../../config/redisConfig';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { bulkMemberMap } from '../../lib/memberUtils';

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
                    type: ProjectEnums.LinkType.DAO,
                    project_type: ProjectEnums.ProjectType.INVESTMENT,
                    title: form.name,
                    description: `${form.name} Responses`,
                    visibility: ProjectEnums.Visibility.PRIVATE,
                    created_by: form.created_by,
                    completed: false,
                    pinned: true,
                    form_id: form_id,
                };

                const projectResult = await axios.post(`${process.env.SERVICE_PROJECT}/project/create`, {
                    project,
                });

                // Invalidate cache
                try {
                    await redis.del(`form:dao:${form.dao_id}`);
                } catch (err) {
                    console.error('Redis error:', err);
                }
            }

            form.form_id = form_id;
            new CreateSuccess(res, 'Form', form);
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

            // Invalidate cache
            try {
                await redis.del(`form:dao:${form.dao_id}`);
                await redis.del(`form:id:${form.form_id}`);
            } catch (err) {
                console.error('Redis error:', err);
            }

            new UpdateSuccess(res, 'Form', response);
        } catch (err: any) {
            next(new ErrorException(err, 'Form update failed!'));
        }
    };

    getFormByDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_id = req.params.daoId;
            const cacheKey = `form:dao:${dao_id}`;

            // Try to fetch the result from cache
            let cachedResult;
            try {
                cachedResult = await redis.get(cacheKey);
            } catch (err) {
                console.error('Redis error:', err);
            }

            if (cachedResult) {
                // If the result is in the cache, parse it and return it
                return new FetchSuccess(res, 'Form by DAO', JSON.parse(cachedResult));
            }

            // If the result is not in the cache, make the request
            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/questions/bydao/${dao_id}`);

            let forms = response.data.form;

            const created_by = forms.map((form: any) => form.created_by);
            const updated_by = forms.map((form: any) => form.updated_by);
            const memberList = await bulkMemberMap([...created_by, ...updated_by]);
            const memberMap = new Map();

            memberList?.forEach((member: any) => {
                memberMap.set(member.member_id, member);
            });

            forms = forms.map((form: any) => {
                form.created_by = memberMap.get(form.created_by) || form.created_by;
                form.updated_by = memberMap.get(form.updated_by) || form.updated_by;
                return form;
            });

            // Store the result in the cache for future use
            try {
                await redis.setex(cacheKey, 60 * 60, JSON.stringify(forms)); // Cache for 1 hour
            } catch (err) {
                console.error('Redis error:', err);
            }

            new FetchSuccess(res, 'Form by DAO', forms);
        } catch (err: any) {
            next(new ErrorException(err, 'Form fetch failed!'));
        }
    };

    deleteForm = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const form_id = req.params.formId;
            const response = await axios.delete(`${process.env.SERVICE_FORMS}/deal/questions/delete/${form_id}`);

            // Invalidate cache
            try {
                await redis.del(`form:id:${form_id}`);
                // If req has the DAO ID, need to invalidate `form:dao:${dao_id}`
            } catch (err) {
                console.error('Redis error:', err);
            }

            new DeleteSuccess(res, 'Form', response);
        } catch (err: any) {
            next(new ErrorException(err, 'Form deletion failed!'));
        }
    };

    getFormById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const form_id = req.params.formId;
            const cacheKey = `form:id:${form_id}`;

            let cachedResult;
            try {
                cachedResult = await redis.get(cacheKey);
            } catch (err) {
                console.error('Redis error:', err);
            }

            if (cachedResult) {
                return new FetchSuccess(res, 'Form by ID', JSON.parse(cachedResult));
            }

            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/questions/${form_id}`);

            try {
                await redis.setex(cacheKey, 60 * 60, JSON.stringify(response)); // Cache for 1 hour
            } catch (err) {
                console.error('Redis error:', err);
            }

            new FetchSuccess(res, 'Form by ID', response);
        } catch (err: any) {
            next(new ErrorException(err, 'Form fetch failed!'));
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
            next(new ErrorException(err, 'SUPPORT QUESTIONS fetch failed!'));
        }
    };
}
