import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { Social } from './utils/types';

export class MemberSocialsController {
    /**
     * POST /api/member/social/create
     * @summary createMemberSocial
     * @tags member
     * @security BasicAuth
     * @param {Array<Social>} request.body.required - Socials type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createMemberSocial = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const socials: Social[] = req.body.socials;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/social/create`, {
                socials: socials,
            });

            // const onboardingResult = await axios.post(`${process.env.SERVICE_ACTIVITY}/onboarding/member/add`, {
            //     member_id: socials[0].member_id,
            //     step_id: OnboardingFlowStep.PROFILE_PICTURE_USERNAME,
            //     value: {
            //         socials: socials,
            //     },
            // });
            return new CreateSuccess(res, 'MEMBER SOCIAL', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a member social'));
        }
    };

    /**
     * GET /api/member/social/get/{memberId}
     * @summary getMemberSocial
     * @tags member
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getMemberSocial = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/social/list/${memberId}`);
            return new FetchSuccess(res, 'MEMBER SOCIAL', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a member social'));
        }
    };

    /**
     * POST /api/member/social/update
     * @summary updateMemberSocial
     * @tags member
     * @security BasicAuth
     * @param {Array<Social>} request.body.required - Socials type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateMemberSocial = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const socials: Social[] = req.body.socials;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/social/update`, {
                socials: socials,
            });
            return new UpdateSuccess(res, 'MEMBER SOCIAL', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating a member social'));
        }
    };

    /**
     * DELETE /api/member/social/delete/{socialId}
     * @summary deleteMemberSocial
     * @tags member
     * @security BasicAuth
     * @param {string} socialId.path - Enter a socialId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteMemberSocial = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const socialId = req.params.socialId;
            const result = await axios.delete(`${process.env.SERVICE_MEMBER}/social/delete/${socialId}`);
            return new DeleteSuccess(res, 'MEMBER SOCIAL', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a member social'));
        }
    };
}
