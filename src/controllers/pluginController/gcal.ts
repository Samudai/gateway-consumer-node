import axios from 'axios';
import { Request, Response } from 'express';
import { MemberOnboardingFlowStep } from '../../utils/enums';

export class GcalController {
    serviceGcal = `${process.env.SERVICE_PLUGIN}/plugins/gcal`;

    auth = async (req: Request, res: Response) => {
        try {
            const link_id = req.body.linkId;
            const code = req.body.code;
            const redirect_uri = req.body.redirectUri;

            console.log('link_id', link_id);
            console.log('code', code);
            console.log('redirect_uri', redirect_uri);

            const response = await axios.post(`${this.serviceGcal}/auth`, {
                link_id,
                code,
                redirect_uri,
            });

            const onboardingResult = await axios.post(`${process.env.SERVICE_ACTIVITY}/onboarding/member/add`, {
                member_id: link_id,
                step_id: MemberOnboardingFlowStep.INTEGRATIONS,
                value: {
                    'google calendar': {
                        code: code,
                        redirect_uri: redirect_uri,
                    },
                },
            });

            return res.status(200).send({
                message: 'Gcal Auth successful',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Gcal Auth failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from gcal',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    getCalAccessForMember = async (req: Request, res: Response) => {
        try {
            const link_id = req.params.linkId;
            const response = await axios.get(`${this.serviceGcal}/access/${link_id}`);
            return res.status(200).send({
                message: 'Gcal Auth successful',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Gcal Auth failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from gcal',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    deleteGcalAccessForMember = async (req: Request, res: Response) => {
        try {
            const link_id = req.params.linkId;
            const response = await axios.delete(`${this.serviceGcal}/${link_id}`);
            return res.status(200).send({
                message: 'Gcal Auth successful',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Gcal Auth failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from gcal',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    linkExists = async (req: Request, res: Response) => {
        try {
            const link_id = req.params.linkId;
            const response = await axios.get(`${this.serviceGcal}/exists/${link_id}`);
            return res.status(200).send({
                message: 'Gcal Auth successful',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Gcal Auth failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from gcal',
                    error: JSON.stringify(err),
                });
            }
        }
    };
}
