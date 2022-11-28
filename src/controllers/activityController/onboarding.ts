import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { AddSuccess } from '../../helper/SuccessHandler';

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
            next(new AddSuccess(result, 'STEP'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while adding Onboarding Step'));
        }
    };
}
