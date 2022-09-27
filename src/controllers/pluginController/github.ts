import axios from 'axios';
import { Request, Response } from 'express';

export class GithubController {
    serviceGithub = `${process.env.SERVICE_PLUGIN}/plugins/github`;
    serviceGithubApp = `${process.env.SERVICE_PLUGIN}/plugins/githubapp`;

    auth = async (req: Request, res: Response) => {
        try {
            const member_id = req.body.member_id;
            const code = req.body.code;
            const redirect_uri = req.body.redirectUri;
            const response = await axios.post(`${this.serviceGithub}/auth`, {
                member_id,
                code,
                redirect_uri,
            });
            return res.status(200).send({
                message: 'Github Auth successful',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Github Auth failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from github',
                    error: JSON.stringify(err.request),
                });
            }
        }
    };

    appauth = async (req: Request, res: Response) => {
        try {
            const member_id = req.body.member_id;
            const code = req.body.code;
            const installation_id = req.body.installation_id;
            const setup_action = req.body.setup_action;
            const state = req.body.state;
            const redirect_uri = req.body.redirectUri;

            const response = await axios.post(`${this.serviceGithubApp}/appauth`, {
                member_id,
                code,
                installation_id,
                setup_action,
                state,
                redirect_uri,
            });
            return res.status(200).send({
                message: 'Github App Auth successful',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Github App Auth failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from github',
                    error: JSON.stringify(err.request),
                });
            }
        }
    };

    memberExists = async (req: Request, res: Response) => {
        try {
            const member_id = req.body.memberId;
            const response = await axios.get(`${this.serviceGithub}/exists/${member_id}`);
            return res.status(200).send({
                message: 'Member exists successful',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Member exists failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from github',
                    error: JSON.stringify(err.request),
                });
            }
        }
    };

    daoExists = async (req: Request, res: Response) => {
        try {
            const dao_id = req.body.daoId;
            const response = await axios.get(`${this.serviceGithubApp}/exists/${dao_id}`);
            return res.status(200).send({
                message: 'Dao exists successful',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Dao exists failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from github',
                    error: JSON.stringify(err.request),
                });
            }
        }
    };
}
