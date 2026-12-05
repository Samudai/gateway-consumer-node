import axios from 'axios';
import { Request, Response, NextFunction } from 'express';
import { MemberOnboardingFlowStep } from '../../utils/enums';

export class GithubController {
    serviceGithub = `${process.env.SERVICE_PLUGIN}/plugins/github`;
    serviceGithubApp = `${process.env.SERVICE_PLUGIN}/plugins/githubapp`;

    /**
     * A type
     * @typedef {object} authGit
     * @property {string} member_id - The member_id
     * @property {string} code - The code
     * @property {string} redirectUri - The redirectUri
     */

    /**
     * POST /api/plugin/github/auth
     * @summary auth
     * @tags plugin
     * @security BasicAuth
     * @param {authGit} request.body.required - authGit type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    auth = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id = req.body.member_id;
            const code = req.body.code;
            const redirectUri = req.body.redirectUri;
            const response = await axios.post(`${this.serviceGithub}/auth`, {
                member_id,
                code,
                redirect_uri: redirectUri,
            });
            let onboardingStatus = false;

            const onboardingResult = await axios.get(`${process.env.SERVICE_MEMBER}/onboarding/${member_id}`);

            if (onboardingResult.data) {
                if (
                    onboardingResult.data.onboarding.admin === false &&
                    onboardingResult.data.onboarding.contributor === false
                ) {
                    onboardingStatus = false;
                } else if (
                    onboardingResult.data.onboarding.admin === true ||
                    onboardingResult.data.onboarding.contributor === true
                ) {
                    onboardingStatus = true;
                } else {
                    onboardingStatus = false;
                }
            } else {
                onboardingStatus = false;
            }

            if (!onboardingStatus) {
                const onboardingResult = await axios.post(`${process.env.SERVICE_ACTIVITY}/onboarding/add`, {
                    link_id: member_id,
                    step_id: MemberOnboardingFlowStep.INTEGRATIONS,
                    value: {
                        github: {
                            code: code,
                            redirect_uri: redirectUri,
                        },
                    },
                });
            }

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
                    error: JSON.stringify(err),
                });
            }
        }
    };

    /**
     * A type
     * @typedef {object} appAuth
     * @property {string} dao_id - The dao_id
     * @property {string} code - The code
     * @property {number} installation_id - The installation_id
     * @property {string} setup_action - The setup_action
     * @property {string} state - The state
     * @property {string} redirectUri - The redirectUri
     */

    /**
     * POST /api/plugin/githubapp/auth
     * @summary appauth
     * @tags plugin
     * @security BasicAuth
     * @param {appAuth} request.body.required - appAuth type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    appauth = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_id: string = req.body.dao_id;
            const code: string = req.body.code;
            const installation_id: number = req.body.installation_id;
            const setup_action: string = req.body.setup_action;
            const state: string = req.body.state;
            const redirect_uri: string = req.body.redirectUri;

            const response = await axios.post(`${this.serviceGithubApp}/auth`, {
                dao_id,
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
                    error: JSON.stringify(err),
                });
            }
        }
    };

    /**
     * GET /api/plugin/github/exists/{memberId}
     * @summary memberExists
     * @tags plugin
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    memberExists = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id = req.params.memberId;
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
                    error: JSON.stringify(err),
                });
            }
        }
    };

    /**
     * GET /api/plugin/githubapp/exists/{daoId}
     * @summary daoExists
     * @tags plugin
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    daoExists = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_id = req.params.daoId;
            const response = await axios.get(`${this.serviceGithubApp}/exists/${dao_id}`);
            return res.status(200).send({
                message: 'DAO exists successful',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'DAO exists failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from github',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    /**
     * GET /api/plugin/githubapp/getrepos/{daoId}
     * @summary getRepos
     * @tags plugin
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getRepos = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_id = req.params.daoId;
            const response = await axios.get(`${this.serviceGithubApp}/getrepos/${dao_id}`);
            return res.status(200).send({
                message: 'Get Repos successful',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Get Repos failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from github',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    /**
     * A type
     * @typedef {object} fechIss
     * @property {string} dao_id.required - The dao_id
     * @property {Array<string>} github_repos - The github_repos
     */

    /**
     * POST /api/plugin/githubapp/fetchissues
     * @summary fetchIssues
     * @tags plugin
     * @security BasicAuth
     * @param {fechIss} request.body.required - fechIss type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    fetchIssues = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_id: string = req.body.dao_id;
            const github_repos: string[] = req.body.github_repos;
            const response = await axios.post(`${this.serviceGithubApp}/fetchissues`, {
                dao_id,
                github_repos,
            });
            return res.status(200).send({
                message: 'Fetch Issues successful',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Fetch Issues failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from github',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    /**
     * POST /api/plugin/githubapp/fetchpullrequests
     * @summary fetchPullRequests
     * @tags plugin
     * @security BasicAuth
     * @param {fechIss} request.body.required - fechIss type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    fetchPullRequests = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_id: string = req.body.dao_id;
            const github_repos: string[] = req.body.github_repos;
            const response = await axios.post(`${this.serviceGithubApp}/fetchpullrequests`, {
                dao_id,
                github_repos,
            });
            return res.status(200).send({
                message: 'Fetch Pull Requests successful',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Fetch Pull Requests failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from github',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    /**
     * DELETE /api/plugin/github/delete/{memberId}
     * @summary deleteGithubForMember
     * @tags plugin
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteGithubForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id = req.params.memberId;
            const response = await axios.delete(`${this.serviceGithub}/${member_id}`);
            return res.status(200).send({
                message: 'Delete Github for Member successful',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Delete Github for Member failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from github',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    /**
     * DELETE /api/plugin/githubapp/delete/{daoId}
     * @summary deleteGithubApp
     * @tags plugin
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteGithubApp = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_id = req.params.daoId;
            const response = await axios.delete(`${this.serviceGithubApp}/${dao_id}`);
            return res.status(200).send({
                message: 'Delete Github App successful',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Delete Github App failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from github',
                    error: JSON.stringify(err),
                });
            }
        }
    };
}
