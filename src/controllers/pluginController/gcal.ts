import { Response, Request } from 'express';
import axios from 'axios';

export class GcalController {
    auth = async (req: Request, res: Response) => {
        try {
            const member_id = req.body.member_id;
            const access_token = req.body.access_token;
            const response = await axios.post(`${process.env.SERVICE_PLUGIN}/plugins/gcal/access`, {
                member_id,
                access_token,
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
                    error: JSON.stringify(err.request),
                });
            }
        }
    };

    getCalAccessForMember = async (req: Request, res: Response) => {
        try {
            const member_id = req.params.memberId;
            const response = await axios.get(`${process.env.SERVICE_PLUGIN}/plugins/gcal/access/${member_id}`);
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
                    error: JSON.stringify(err.request),
                });
            }
        }
    };

    deleteGcalAccessForMember = async (req: Request, res: Response) => {
        try {
            const member_id = req.params.memberId;
            const response = await axios.delete(`${process.env.SERVICE_PLUGIN}/plugins/gcal/${member_id}`);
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
                    error: JSON.stringify(err.request),
                });
            }
        }
    };

    memberExists = async (req: Request, res: Response) => {
        try {
            const member_id = req.params.memberId;
            const response = await axios.get(`${process.env.SERVICE_PLUGIN}/plugins/gcal/exists/${member_id}`);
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
                    error: JSON.stringify(err.request),
                });
            }
        }
    };
}
