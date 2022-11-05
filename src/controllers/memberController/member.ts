import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../helper/SuccessHandler';
import { upload } from '../../lib/profilePhotoUpload';
import { MemberOnboardingFlowStep, ProfilePicture } from '../../utils/enums';
import { FetchMemberType } from './utils/enums';
import { Member, MemberFetch, MemberFilter, Onboarding, Social } from './utils/types';

export class MemberController {
    fetchMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member: MemberFetch = req.body.member;
            let member_id = '';
            let username = '';
            let wallet_address = '';
            let discord_user_id = '';
            let memberResult: any;
            if (member.type === FetchMemberType.MEMBER_ID) {
                member_id = member.value;
                const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/fetch`, {
                    type: FetchMemberType.MEMBER_ID,
                    member_id,
                });
                memberResult = result.data;
            } else if (member.type === FetchMemberType.USERNAME) {
                username = member.value;
                const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/fetch`, {
                    type: FetchMemberType.USERNAME,
                    username,
                });
                memberResult = result.data;
            } else if (member.type === FetchMemberType.WALLET_ADDRESS) {
                wallet_address = member.value;
                const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/fetch`, {
                    type: FetchMemberType.WALLET_ADDRESS,
                    wallet_address,
                });
                memberResult = result.data;
            } else if (member.type === FetchMemberType.DISCORD_ID) {
                discord_user_id = member.value;
                const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/fetch`, {
                    type: FetchMemberType.DISCORD_ID,
                    discord_user_id,
                });
                memberResult = result.data;
            }
            if (memberResult) {
                const socialsResult = await axios.get(
                    `${process.env.SERVICE_MEMBER}/social/list/${memberResult.member.member_id}`
                );
                memberResult.socials = socialsResult.data.socials;
            }
            next(new FetchSuccess(memberResult!, 'MEMBER'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a member'));
        }
    };

    updateMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member: Member = req.body.member;
            const socials: Social[] = req.body.socials;
            const memberUpdateResult = await axios.post(`${process.env.SERVICE_MEMBER}/member/update`, {
                member,
            });

            const socialUpdateResult = await axios.post(`${process.env.SERVICE_MEMBER}/social/update`, {
                socials,
            });
            next(new UpdateSuccess({ member: member, socials: socials }, 'MEMBER'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating a member'));
        }
    };

    deleteMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.delete(`${process.env.SERVICE_MEMBER}/member/${memberId}`);
            next(new DeleteSuccess(result, 'MEMBER'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting a member'));
        }
    };

    getMembersBulk = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_ids: string[] = req.body.memberIds;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/getbulkbyid`, {
                member_ids,
            });
            next(new FetchSuccess(result, 'MEMBER'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching members'));
        }
    };

    getMemberbyDiscord = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const discordId = req.params.discordId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/member/bydiscorduserid/${discordId}/`);
            next(new FetchSuccess(result, 'MEMBER'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a member'));
        }
    };

    filterMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const filter: MemberFilter = req.body.filter;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/filter`, {
                filter,
            });
            next(new FetchSuccess(result, 'MEMBERS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching members'));
        }
    };
    checkUserName = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const username = req.params.username;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/member/username/exist/${username}`);
            next(new FetchSuccess(result, 'MEMBER'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a member'));
        }
    };

    createProfilePicture = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id = req.body.memberId;
            const nftProfileLink = req.body.nftProfileLink;
            const typeOfProfilePicture: string = req.body.typeOfProfilePicture;
            let profilePicture;
            if (req.files) {
                profilePicture = req.files.file;
            }

            let profilePictureUrl: string = '';
            if (parseInt(typeOfProfilePicture) === ProfilePicture.Photo && profilePicture) {
                const result = await upload(profilePicture);
                profilePictureUrl = result!;
            } else {
                profilePictureUrl = nftProfileLink;
            }

            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/update/profilepicture`, {
                member_id: member_id,
                url: profilePictureUrl,
            });

            const onboardingResult = await axios.post(`${process.env.SERVICE_ACTIVITY}/onboarding/add`, {
                link_id: member_id,
                step_id: MemberOnboardingFlowStep.PROFILE_PICTURE_USERNAME,
                value: {
                    profile_picture: profilePictureUrl,
                },
            });
            next(new CreateSuccess(profilePictureUrl, 'MEMBER PROFILE PICTURE'));
            return res.status(201).send({
                message: 'Member profile picture created successfully',
                data: profilePictureUrl,
            });
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a member profile picture'));
        }
    };

    updateProfilePicture = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id = req.body.memberId;
            const nftProfileLink = req.body.nftProfileLink;
            const typeOfProfilePicture: string = req.body.typeOfProfilePicture;
            let profilePicture;
            if (req.files) {
                profilePicture = req.files.file;
            }

            let profilePictureUrl: string = '';
            if (parseInt(typeOfProfilePicture) === ProfilePicture.Photo && profilePicture) {
                const result = await upload(profilePicture);
                profilePictureUrl = result!;
            } else {
                profilePictureUrl = nftProfileLink;
            }

            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/update/profilepicture`, {
                member_id: member_id,
                url: profilePictureUrl,
            });

            next(new UpdateSuccess(profilePictureUrl, 'MEMBER PROFILE PICTURE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating a member profile picture'));
        }
    };

    updateSubdomainForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.body.memberId;
            const subdomain = req.body.subdomain;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/update/subdomain`, {
                member_id: memberId,
                subdomain: subdomain,
            });
            next(new UpdateSuccess(result, 'MEMBER SUBDOMAIN'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating a member'));
        }
    };

    getInviteCountForMember = async (req: Request, res: Response) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/member/invitecount/${memberId}`);
            return res.status(200).send({
                message: 'Member invite count fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching a member', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateSkillsForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId: string = req.body.memberId;
            const skills: string[] = req.body.skills;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/update/skills`, {
                member_id: memberId,
                skills: skills,
            });
            next(new UpdateSuccess(result, 'MEMBER SKILLS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating member skills'));
        }
    };

    listSkills = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/skill/list`);
            next(new FetchSuccess(result, 'MEMBER SKILLS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a member skills'));
        }
    };

    updateOnBoarding = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const onBoarding: Onboarding = req.body.onBoarding;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/onboarding`, {
                onboarding: onBoarding,
            });
            next(new UpdateSuccess(result, 'MEMBER ONBOARDING'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating a member onboarding'));
        }
    };

    updateCeramicStream = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id = req.body.memberId;
            const ceramic_stream = req.body.streamId;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/update/ceramicstream`, {
                member_id: member_id,
                ceramic_stream: ceramic_stream,
            });
            next(new UpdateSuccess(result, 'CERAMIC STREAM'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating a ceramic stream'));
        }
    };
}
