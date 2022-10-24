import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import { upload } from '../../lib/profilePhotoUpload';
import { MemberOnboardingFlowStep, ProfilePicture } from '../../utils/enums';
import { FetchMemberType } from './utils/enums';
import {
    ConnectionRequest,
    Member,
    MemberFetch,
    MemberFilter, Onboarding,
    Social,
    Wallet
} from './utils/types';

export class MemberController {
    fetchMember = async (req: Request, res: Response) => {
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
            return res.status(200).send({
                message: 'Member fetched successfully',
                data: memberResult!,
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



    updateMember = async (req: Request, res: Response) => {
        try {
            const member: Member = req.body.member;
            const socials: Social[] = req.body.socials;
            const memberUpdateResult = await axios.post(`${process.env.SERVICE_MEMBER}/member/update`, {
                member,
            });

            const socialUpdateResult = await axios.post(`${process.env.SERVICE_MEMBER}/social/update`, {
                socials,
            });

            return res.status(201).send({
                message: 'Member updated successfully',
                data: { member: member, socials: socials },
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating a member', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    deleteMember = async (req: Request, res: Response) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.delete(`${process.env.SERVICE_MEMBER}/member/${memberId}`);
            return res.status(200).send({
                message: 'Member deleted successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while deleting a member', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getMembersBulk = async (req: Request, res: Response) => {
        try {
            const member_ids: string[] = req.body.memberIds;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/getbulkbyid`, {
                member_ids,
            });
            return res.status(200).send({
                message: 'Members fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching members', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getMemberbyDiscord = async (req: Request, res: Response) => {
        try {
            const discordId = req.params.discordId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/member/bydiscorduserid/${discordId}/`);
            return res.status(200).send({
                message: 'Member fetched successfully',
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

    filterMember = async (req: Request, res: Response) => {
        try {
            const filter: MemberFilter = req.body.filter;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/filter`, {
                filter,
            });
            return res.status(200).send({
                message: 'Members fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching members', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
    checkUserName = async (req: Request, res: Response) => {
        try {
            const username = req.params.username;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/member/username/exist/${username}`);
            return res.status(200).send({
                message: 'Member fetched successfully',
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

    addWallet = async (req: Request, res: Response) => {
        try {
            const memberId = req.body.memberId;
            const walletAddress = req.body.walletAddress;
            const chainId = req.body.chainId;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/addwallet`, {
                member_id: memberId,
                wallet_address: walletAddress,
                chain_id: chainId,
            });
            return res.status(201).send({
                message: 'Member wallet added successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating a member', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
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

            const onboardingResult = await axios.post(`${process.env.SERVICE_ACTIVITY}/onboarding/member/add`, {
                member_id: member_id,
                step_id: MemberOnboardingFlowStep.PROFILE_PICTURE_USERNAME,
                value: {
                    profile_picture: profilePictureUrl,
                },
            });

            return res.status(201).send({
                message: 'Member profile picture created successfully',
                data: profilePictureUrl,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while creating a member profile picture',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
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

            return res.status(201).send({
                message: 'Member profile picture created successfully',
                data: profilePictureUrl,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while creating a member profile picture',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateSubdomainForMember = async (req: Request, res: Response) => {
        try {
            const memberId = req.body.memberId;
            const subdomain = req.body.subdomain;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/update/subdomain`, {
                member_id: memberId,
                subdomain: subdomain,
            });
            return res.status(201).send({
                message: 'Member subdomain updated successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating a member', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateSkillsForMember = async (req: Request, res: Response) => {
        try {
            const memberId: string = req.body.memberId;
            const skills: string[] = req.body.skills;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/update/skills`, {
                member_id: memberId,
                skills: skills,
            });
            return res.status(200).send({
                message: 'Member skills updated successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating member skills', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    //Skills

    createMemberSkill = async (req: Request, res: Response) => {
        try {
            const skill = req.body.skill;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/skill/create`, {
                skill: skill,
            });
            return res.status(201).send({
                message: 'Member skill created successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while creating a member skill', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    listSkills = async (req: Request, res: Response) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/skill/list`);
            return res.status(200).send({
                message: 'Member skills fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching a member skills', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    deleteSkill = async (req: Request, res: Response) => {
        try {
            const skillId = req.params.skillId;
            const result = await axios.delete(`${process.env.SERVICE_MEMBER}/skill/${skillId}`);
            return res.status(200).send({
                message: 'Member skill deleted successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while deleting a member skill', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateOnBoarding = async (req: Request, res: Response) => {
        try {
            const onBoarding: Onboarding = req.body.onBoarding;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/onboarding`, {
                onboarding: onBoarding,
            });
            return res.status(201).send({
                message: 'Member onboarding updated successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while updating a member onboarding',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    //Socials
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

    //wallet
    createWallet = async (req: Request, res: Response) => {
        try {
            const wallet: Wallet = req.body.wallet;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/wallet/create`, {
                wallet: wallet,
            });
            return res.status(201).send({
                message: 'Wallet created successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while creating a wallet', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateWallet = async (req: Request, res: Response) => {
        try {
            const wallet: Wallet = req.body.wallet;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/wallet/update`, {
                wallet: wallet,
            });
            return res.status(201).send({
                message: 'Wallet updated successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating a wallet', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    deleteWalletForMember = async (req: Request, res: Response) => {
        try {
            const memberId = req.params.memberId;
            const wallet_add = req.params.walletAddress;
            const result = await axios.delete(`${process.env.SERVICE_MEMBER}/wallet/delete/${memberId}/${wallet_add}`);
            return res.status(200).send({
                message: 'Wallet deleted successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while deleting a wallet', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getDefaultWallet = async (req: Request, res: Response) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/wallet/default/${memberId}`);
            return res.status(200).send({
                message: 'Wallet fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching a wallet', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    //Connections

    createConnection = async (req: Request, res: Response) => {
        try {
            const { sender_id, receiver_id, status } = req.body;
            const connection = {
                sender_id: sender_id,
                receiver_id: receiver_id,
                status: status,
            };
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/connection/create`, {
                connection: connection,
            });
            return res.status(201).send({
                message: 'Connection created successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while creating a connection', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    listbySender = async (req: Request, res: Response) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/connection/listbysender/${memberId}`);
            return res.status(200).send({
                message: 'Connection fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching a connection', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    listbyReceiver = async (req: Request, res: Response) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/connection/listbyreceiver/${memberId}`);
            return res.status(200).send({
                message: 'Connection fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching a connection', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getConnectionsByMemberId = async (req: Request, res: Response) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/connection/list/${memberId}`);
            return res.status(200).send({
                message: 'Connection fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching a connection', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateConnection = async (req: Request, res: Response) => {
        try {
            const connection: ConnectionRequest = req.body.connection;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/connection/update`, {
                connection: connection,
            });
            return res.status(201).send({
                message: 'Connection updated successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating a connection', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    deleteConnection = async (req: Request, res: Response) => {
        try {
            const senderId = req.params.senderId;
            const receiverId = req.params.receiverId;
            const result = await axios.delete(
                `${process.env.SERVICE_MEMBER}/connection/delete/${senderId}/${receiverId}`
            );
            return res.status(200).send({
                message: 'Connection deleted successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while deleting a connection', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getConnectionStatus = async (req: Request, res: Response) => {
        try {
            const viewerId = req.params.viewerId;
            const memberId = req.params.memberId;

            const result = await axios.get(
                `${process.env.SERVICE_MEMBER}/connection/status/${viewerId}/${memberId}`
            );
            return res.status(200).send({
                message: 'Connection status fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching a connection status', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };


    //discovery

    discoverCaptain = async (req: Request, res: Response) => {
        try {
            const filter: MemberFilter = req.body.filter;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/discovercaptain`, {
                filter: filter,
            });
            return res.status(200).send({
                message: 'Captain discovered successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while discovering a captain', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    discoverMember = async (req: Request, res: Response) => {
        try {
            const filter: MemberFilter = req.body.filter;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/discovermember`, {
                filter: filter,
            });
            return res.status(200).send({
                message: 'Member discovered successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while discovering a member', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateCeramicStream = async (req: Request, res: Response) => {
        try {
            const member_id = req.body.memberId;
            const ceramic_stream = req.body.streamId;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/update/ceramicstream`, {
                member_id: member_id,
                ceramic_stream: ceramic_stream,
            });
            return res.status(200).send({
                message: 'Ceramic stream updated successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating ceramic stream', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    //Reviews
    createReview = async (req: Request, res: Response) => {
        try {
            const review = req.body.review;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/reviews/create`, {
                review: review,
            });
            return res.status(201).send({
                message: 'Review created successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while creating a review', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    listReview = async (req: Request, res: Response) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/reviews/list/${memberId}`);
            return res.status(200).send({
                message: 'Review fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching a review', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    listByReviewerId = async (req: Request, res: Response) => {
        try {
            const reviewerId = req.params.reviewerId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/reviews/listbyreviewerid/${reviewerId}`);
            return res.status(200).send({
                message: 'Review fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching a review', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    deleteReview = async (req: Request, res: Response) => {
        try {
            const reviewId = req.params.reviewId;
            const result = await axios.delete(`${process.env.SERVICE_MEMBER}/reviews/delete/${reviewId}`);
            return res.status(200).send({
                message: 'Review deleted successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while deleting a review', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
