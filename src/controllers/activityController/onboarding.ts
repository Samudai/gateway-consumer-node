import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { AddSuccess } from '../../lib/helper/Responsehandler';

export class OnboardingController {
    /**
     * A type
     * @typedef {object} Onboard
     * @property {string} linkId.required - The link id
     * @property {string} stepId.required - The step id
     * @property {object} value - A value
     */
    /**
     * POST /api/onboarding/add
     * @summary addStep
     * @tags activity
     * @security BasicAuth
     * @param {Onboard} request.body.required - Onboard type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    addStep = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const link_id: string = req.body.linkId;
            const step_id: string = req.body.stepId;
            const value: any = req.body.value;

            const result = await axios.post(`${process.env.SERVICE_ACTIVITY}/onboarding/add`, {
                link_id,
                step_id,
                value,
            });
            return new AddSuccess(res, 'Step', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while adding Onboarding Step'));
        }
    };
}
