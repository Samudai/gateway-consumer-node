import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../helper/SuccessHandler';
import { Social } from './utils/types';

export class MemberSocialsController {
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
            next(new CreateSuccess(result, 'MEMBER SOCIAL'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a member social'));
        }
    };

    getMemberSocial = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/social/list/${memberId}`);
            next(new FetchSuccess(result, 'MEMBER SOCIAL'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a member social'));
        }
    };

    updateMemberSocial = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const socials: Social[] = req.body.socials;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/social/update`, {
                socials: socials,
            });
            next(new UpdateSuccess(result, 'MEMBER SOCIAL'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating a member social'));
        }
    };

    deleteMemberSocial = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const socialId = req.params.socialId;
            const result = await axios.delete(`${process.env.SERVICE_MEMBER}/social/delete/${socialId}`);
            next(new DeleteSuccess(result, 'MEMBER SOCIAL'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting a member social'));
        }
    };
}
