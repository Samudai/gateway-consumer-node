import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { AddSuccess } from '../../lib/helper/Responsehandler';

export class OnboardingController {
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
