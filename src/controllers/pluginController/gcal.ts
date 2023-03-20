import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { DeleteSuccess, UniversalSuccess } from '../../lib/helper/Responsehandler';
import { DAOOnboardingFlowStep, MemberOnboardingFlowStep } from '../../utils/enums';

export class GcalController {
    serviceGcal = `${process.env.SERVICE_PLUGIN}/plugins/gcal`;

    /**
     * A type
     * @typedef {object} authG
     * @property {string} linkId - The linkId
     * @property {string} code - The code
     * @property {string} redirectUri - The redirectUri
     */

    /**
     * POST /api/plugin/gcal/auth
     * @summary auth
     * @tags plugin
     * @security BasicAuth
     * @param {authG} request.body.required - authG type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    auth = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const link_id = req.body.linkId;
            const code = req.body.code;
            const redirect_uri = req.body.redirectUri;

            const response = await axios.post(`${this.serviceGcal}/auth`, {
                link_id,
                code,
                redirect_uri,
            });

            //get value of redirect_uri after slash in the url
            const type = redirect_uri.split('/').pop();
            if (type === 'gcaluser') {
                let onboardingStatus = false;

                const onboardingResult = await axios.get(`${process.env.SERVICE_MEMBER}/onboarding/${link_id}`);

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
                        link_id: link_id,
                        step_id: MemberOnboardingFlowStep.INTEGRATIONS,
                        value: {
                            'google calendar': {
                                code: code,
                                redirect_uri: redirect_uri,
                            },
                        },
                    });
                }
            } else if (type === 'gcaldao') {
                const daoResult = await axios.get(`${process.env.SERVICE_DAO}/dao/${link_id}`);
                const dao = daoResult.data.dao;

                if (!dao.onboarding) {
                    const onboardingResult = await axios.post(`${process.env.SERVICE_ACTIVITY}/onboarding/add`, {
                        link_id: link_id,
                        step_id: DAOOnboardingFlowStep.INTEGRATIONS,
                        value: {
                            'google calendar': {
                                code: code,
                                redirect_uri: redirect_uri,
                            },
                        },
                    });
                }
            }
            return new UniversalSuccess(res, 'Gcal Authenticated', response.data);
        } catch (err: any) {
            // console.log(err);
            return next(new ErrorException(err, 'Gcal Auth failed!'));
        }
    };

    /**
     * GET /api/plugin/gcal/get/access/{linkId}
     * @summary getCalAccessForMember
     * @tags plugin
     * @security BasicAuth
     * @param {string} linkId.path - Enter a linkId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getCalAccessForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const link_id = req.params.linkId;
            const response = await axios.get(`${this.serviceGcal}/access/${link_id}`);
            return new UniversalSuccess(res, 'Gcal Accessed for Member', response.data);
        } catch (err: any) {
            return next(new ErrorException(err, 'Gcal Access failed for Member!'));
        }
    };

    /**
     * DELETE /api/plugin/gcal/delete/{linkId}
     * @summary deleteGcalAccessForMember
     * @tags plugin
     * @security BasicAuth
     * @param {string} linkId.path - Enter a linkId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteGcalAccessForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const link_id = req.params.linkId;
            const response = await axios.delete(`${this.serviceGcal}/${link_id}`);
            return new DeleteSuccess(res, 'Gcal', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Gcal Delete failed for Member!'));
        }
    };

    linkExists = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const link_id = req.params.linkId;
            const response = await axios.get(`${this.serviceGcal}/exists/${link_id}`);
            return new UniversalSuccess(res, 'Gcal Link Exist Checked', response.data);
        } catch (err: any) {
            return next(new ErrorException(err, 'Gcal Link Exist Check Failed!'));
        }
    };
}
