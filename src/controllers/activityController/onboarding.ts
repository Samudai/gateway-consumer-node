import axios from 'axios';
import { Request, Response } from 'express';

export class OnboardingController {
    addStep = async (req: Request, res: Response) => {
        try {
            const link_id: string = req.body.linkId;
            const step_id: string = req.body.stepId;
            const value: any = req.body.value;

            const result = await axios.post(`${process.env.SERVICE_ACTIVITY}/onboarding/add`, {
                link_id,
                step_id,
                value,
            });
            res.status(201).send({ message: 'Step added successfully', data: result.data.data });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while adding Onboarding Step',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
