import axios from 'axios';
import { Request, Response } from 'express';
import { Social } from './utils/types';

export class MemberSocialsController {
    createMemberSocial = async (req: Request, res: Response) => {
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

            return res.status(201).send({
                message: 'Member social created successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while creating a member social', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getMemberSocial = async (req: Request, res: Response) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/social/list/${memberId}`);
            return res.status(200).send({
                message: 'Member social fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching a member social', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateMemberSocial = async (req: Request, res: Response) => {
        try {
            const socials: Social[] = req.body.socials;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/social/update`, {
                socials: socials,
            });
            return res.status(201).send({
                message: 'Member social updated successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating a member social', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    deleteMemberSocial = async (req: Request, res: Response) => {
        try {
            const socialId = req.params.socialId;
            const result = await axios.delete(`${process.env.SERVICE_MEMBER}/social/delete/${socialId}`);
            return res.status(200).send({
                message: 'Member social deleted successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while deleting a member social', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
