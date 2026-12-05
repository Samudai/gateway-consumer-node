import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess } from '../../lib/helper/Responsehandler';
import { DiscussionCategory } from '../discussionController/utils/enums';
import { Discussion } from '../discussionController/utils/types';
import { ResponseType } from '../projectController/utils/enums';
import { TaskFormResponse } from '../projectController/utils/types';
import { FormResponse } from './utils/types';

export class FormResponseController {
    magicNumber: number = 65536;

    /**
     * POST /api/form/deal/response/create
     * @summary createForm
     * @tags form
     * @security BasicAuth
     * @param {FormResponse} request.body.required
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createResponse = async (req: Request, res: Response, next: NextFunction) => {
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
            return new CreateSuccess(res, 'RESPONSE', {
                response_id: response.data,
                project_id: projectId,
                discussion_id: createDiscussion.data,
            });
        } catch (err: any) {
            return next(new ErrorException(err, 'Response creation failed'));
        }
    };

    /**
     * GET /api/form/deal/response/get/{responseId}
     * @summary getFormResponse
     * @tags form
     * @security BasicAuth
     * @param {string} responseId.path - Enter a responseId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getFormResponse = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/response/${req.params.responseId}`);
            return new FetchSuccess(res, 'RESPONSE', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Response fetch failed'));
        }
    };

    /**
     * GET /api/form/deal/response/getbyform/{formId}
     * @summary getFormResponseForForm
     * @tags form
     * @security BasicAuth
     * @param {string} formId.path - Enter a formId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getFormResponseForForm = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const form_id = req.params.formId;
            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/response/byform/${form_id}`);

            return new FetchSuccess(res, 'RESPONSE', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Response fetch failed'));
        }
    };

    /**
     * GET /api/form/deal/response/getbydao/{daoId}
     * @summary getResponseByDAOId
     * @tags form
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getResponseByDAOId = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;

            const formResult = await axios.get(`${process.env.SERVICE_FORMS}/deal/questions/bydao/${daoId}`);
            const form_id = formResult.data.form.form_id;
            const response = await axios.get(`${process.env.SERVICE_FORMS}/deal/response/byform/${form_id}`);

            //console.log(response.data);
            return new FetchSuccess(res, 'RESPONSE', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Response fetch failed'));
        }
    };

    /**
     * DELETE /api/form/deal/response/delete/{responseId}
     * @summary deleteResponse
     * @tags form
     * @security BasicAuth
     * @param {string} responseId.path - Enter a responseId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteResponse = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const response_id = req.params.responseId;
            const response = await axios.delete(`${process.env.SERVICE_FORMS}/deal/response/${response_id}`);
            return new DeleteSuccess(res, 'RESPONSE', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Response delete failed'));
        }
    };
}
