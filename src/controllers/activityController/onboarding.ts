import { Response, Request } from 'express';
import axios from 'axios';

export class OnboardingController {
    addStep = async (req: Request, res: Response) => {
        try {
            const member_id: string = req.body.memberId;
            const step_id: string = req.body.stepId;
            const value: any = req.body.value;
            
            const result = await axios.post(`${process.env.SERVICE_ACTIVITY}/onboarding/member/add`, {
                member_id,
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
