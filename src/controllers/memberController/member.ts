import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { deleteMemberFromRedis } from '../../lib/memberUtils';
import { upload } from '../../lib/profilePhotoUpload';
import { MemberOnboardingFlowStep, ProfilePicture } from '../../utils/enums';
import { FetchMemberType } from './utils/enums';
import { Member, MemberFetch, MemberFilter, Onboarding, Social } from './utils/types';

export class MemberController {
    /**
     * POST /api/member/fetch
     * @summary fetchMember
     * @tags member
     * @security BasicAuth
     * @param {MemberFetch} request.body.required - MemberFetch type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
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
            return new FetchSuccess(res, 'MEMBER', memberResult!);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a member'));
        }
    };

    /**
     * A type
     * @typedef {object} updateMem
     * @property {Member} member.required - The Member
     * @property {Array<Social>} socials.required - The socials
     */

    /**
     * POST /api/member/update
     * @summary updateMember
     * @tags member
     * @security BasicAuth
     * @param {updateMem} request.body.required - updateMem type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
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

            const clearRedis = await deleteMemberFromRedis(member.member_id);

            if (clearRedis) {
                return new UpdateSuccess(res, 'MEMBER', { member: member, socials: socials });
            }
            return res.status(500).send({ message: 'Internal server error', error: 'Redis error' });
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating a member'));
        }
    };

    /**
     * DELETE /api/member/delete/{memberId}
     * @summary deleteMember
     * @tags member
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.delete(`${process.env.SERVICE_MEMBER}/member/${memberId}`);
            return new DeleteSuccess(res, 'MEMBER', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a member'));
        }
    };

    /**
     * POST /api/member/getmembers
     * @summary getMembersBulk
     * @tags member
     * @security BasicAuth
     * @param {Array<string>} request.body.required - memberIds type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    getMembersBulk = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_ids: string[] = req.body.memberIds;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/getbulkbyid`, {
                member_ids,
            });
            return new FetchSuccess(res, 'MEMBER', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching members'));
        }
    };

    getMemberbyDiscord = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const discordId = req.params.discordId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/member/bydiscorduserid/${discordId}/`);
            return new FetchSuccess(res, 'MEMBER', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a member'));
        }
    };

    filterMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const filter: MemberFilter = req.body.filter;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/filter`, {
                filter,
            });
            return new FetchSuccess(res, 'MEMBERS', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching members'));
        }
    };

    /**
     * GET /api/member/checkusername/{username}
     * @summary checkUserName
     * @tags member
     * @security BasicAuth
     * @param {string} username.path - Enter a username
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    checkUserName = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const username = req.params.username;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/member/username/exist/${username}`);
            return new FetchSuccess(res, 'MEMBER', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a member'));
        }
    };

    /**
     * A type
     * @typedef {object} createProf
     * @property {string} memberId.required - The memberId
     * @property {string} nftProfileLink.required - The nftProfileLink
     * @property {string} typeOfProfilePicture.required - The typeOfProfilePicture
     */

    /**
     * POST /api/member/uploadProfilePicture
     * @summary createProfilePicture
     * @tags member
     * @security BasicAuth
     * @param {createProf} request.body.required - createProf type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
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
            return new CreateSuccess(res, 'MEMBER PROFILE PICTURE', profilePictureUrl);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a member profile picture'));
        }
    };

    /**
     * POST /api/member/update/pfp
     * @summary updateProfilePicture
     * @tags member
     * @security BasicAuth
     * @param {createProf} request.body.required - createProf type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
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

            return new UpdateSuccess(res, 'MEMBER PROFILE PICTURE', profilePictureUrl);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating a member profile picture'));
        }
    };

    /**
     * A type
     * @typedef {object} updateSubdom
     * @property {string} memberId.required - The memberId
     * @property {string} subdomain.required - The subdomain
     */

    /**
     * POST /api/member/update/subdomain
     * @summary updateSubdomainForMember
     * @tags member
     * @security BasicAuth
     * @param {updateSubdom} request.body.required - updateSubdom type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateSubdomainForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.body.memberId;
            const subdomain = req.body.subdomain;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/update/subdomain`, {
                member_id: memberId,
                subdomain: subdomain,
            });
            return new UpdateSuccess(res, 'MEMBER SUBDOMAIN', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating a member'));
        }
    };

    /**
     * GET /api/member/get/invitecount/{memberId}
     * @summary getInviteCountForMember
     * @tags member
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getInviteCountForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/member/invitecount/${memberId}`);
            return new FetchSuccess(res, 'MEMBER INVITE COUNT', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a member'));
        }
    };

    /**
     * A type
     * @typedef {object} updateSkill
     * @property {string} memberId.required - The memberId
     * @property {Array<string>} skills.required - The skills
     */

    /**
     * POST /api/member/update/subdomain
     * @summary updateSkillsForMember
     * @tags member
     * @security BasicAuth
     * @param {updateSkill} request.body.required - updateSkill type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateSkillsForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId: string = req.body.memberId;
            const skills: string[] = req.body.skills;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/update/skills`, {
                member_id: memberId,
                skills: skills,
            });
            return new UpdateSuccess(res, 'MEMBER SKILLS', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating member skills'));
        }
    };

    /**
     * GET /api/member/skill/getall
     * @summary listSkills
     * @tags member
     * @security BasicAuth
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    listSkills = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/skill/list`);
            return new FetchSuccess(res, 'MEMBER SKILLS', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a member skills'));
        }
    };

    /**
     * POST /api/member/onboarding
     * @summary updateOnBoarding
     * @tags member
     * @security BasicAuth
     * @param {Onboarding} request.body.required - Onboarding type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateOnBoarding = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const onBoarding: Onboarding = req.body.onBoarding;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/onboarding`, {
                onboarding: onBoarding,
            });
            return new UpdateSuccess(res, 'MEMBER ONBOARDING', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating a member onboarding'));
        }
    };

    /**
     * A type
     * @typedef {object} updateCer
     * @property {string} memberId.required - The memberId
     * @property {string} streamId.required - The streamId
     */

    /**
     * POST /api/member/update/ceramic
     * @summary updateCeramicStream
     * @tags member
     * @security BasicAuth
     * @param {updateCer} request.body.required - updateCer type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateCeramicStream = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id = req.body.memberId;
            const ceramic_stream = req.body.streamId;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/update/ceramicstream`, {
                member_id: member_id,
                ceramic_stream: ceramic_stream,
            });
            return new UpdateSuccess(res, 'CERAMIC STREAM', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating a ceramic stream'));
        }
    };
}
