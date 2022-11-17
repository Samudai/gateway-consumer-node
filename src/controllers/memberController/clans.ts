import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import {
    AddSuccess,
    BadGateway,
    CreateSuccess,
    DeleteSuccess,
    FetchSuccess,
    UniversalSuccess,
    UpdateSuccess,
} from '../../helper/SuccessHandler';
import { ClanRole, FetchMemberType } from './utils/enums';
import { Clan, ClanInvite, ClanMember, ClanMemberInfo, ClanProjectInfo, ClanResponse, ClanView } from './utils/types';
export class ClansController {
    createClan = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const clan: Clan = req.body.clan;

            const result = await axios.post(`${process.env.SERVICE_MEMBER}/clan/create`, {
                clan,
            });

            if (result.status === 200) {
                const memberResponse = await axios.post(`${process.env.SERVICE_MEMBER}/member/fetch`, {
                    type: FetchMemberType.MEMBER_ID,
                    member_id: clan.created_by,
                });

                const clanMember: ClanMember = {
                    clan_id: result.data.clan_id,
                    member_id: clan.created_by,
                    role: ClanRole.OWNER,
                    username: memberResponse.data.member.username,
                    profile_picture: memberResponse.data.member.profile_picture,
                    notification: true,
                };

                const memberResult = await axios.post(`${process.env.SERVICE_MEMBER}/clan/addmember`, {
                    clan_member: clanMember,
                });
            }

            next(new CreateSuccess(result, 'CLAN'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a clan'));
        }
    };

    addClanMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const clan_member: ClanMember = req.body.clanMember;

            const result = await axios.post(`${process.env.SERVICE_MEMBER}/clan/addmember`, {
                clan_member,
            });
            next(new AddSuccess(result, 'CLAN'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while adding a clan member'));
        }
    };

    getClan = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const clanId = req.params.clanId;

            //Initializers
            let clanAdmin: ClanMemberInfo;
            let clanMembers: ClanMemberInfo[] = [];
            let clanResponse: ClanResponse;
            let clanProject: ClanProjectInfo;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/clan/${clanId}`);
            const clan: ClanView = result.data.clan;

            if (result.status === 200) {
                const admin: ClanMember = clan.members.find((member) => member.role === ClanRole.OWNER)!;
                const members: ClanMember[] = clan.members.filter((member) => member.role !== ClanRole.OWNER);

                members.forEach((member: ClanMember) => {
                    clanMembers.push({
                        member_id: member.member_id,
                        username: member.username,
                        profile_picture: member.profile_picture,
                    });
                });

                clanResponse = {
                    clan_id: clan.clan_id,
                    name: clan.name,
                    visbility: clan.visbility,
                    avatar: clan.avatar,
                    created_by: clan.created_by,

                    members: clanMembers,
                    admin: {
                        member_id: admin.member_id,
                        username: admin.username,
                        profile_picture: admin.profile_picture,
                    },

                    projects: {
                        active: [],
                        completed: [],
                    },

                    earned_badges: [],
                    skills: [],
                    reviews: [],
                    applications: [],
                    total_bounty: {
                        value: 0,
                        data: [],
                    },
                    chat_id: '',
                    created_at: clan.created_at,
                    updated_at: clan.updated_at,
                };
                next(new FetchSuccess(clanResponse!, 'CLAN'));
            } else {
                next(new BadGateway('CLAN Finding'));
            }
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a clan'));
        }
    };

    updateClan = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const clan: Clan = req.body.clan;

            const result = await axios.put(`${process.env.SERVICE_MEMBER}/clan/update`, {
                clan,
            });
            next(new UpdateSuccess(result, 'CLAN'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating a clan'));
        }
    };

    deleteClan = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const clanId = req.params.clanId;

            const result = await axios.delete(`${process.env.SERVICE_MEMBER}/clan/${clanId}`);
            next(new DeleteSuccess(result, 'CLAN'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting a clan'));
        }
    };

    removeClanMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id: string = req.params.memberId;
            const clan_id: string = req.params.clanId;

            const result = await axios.delete(
                `${process.env.SERVICE_MEMBER}/clan/removemember/${clan_id}/${member_id}`
            );
            next(new UniversalSuccess(result.data, 'CLAN MEMBER removed'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while removing a clan member'));
        }
    };

    getClansByMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;

            const result = await axios.get(`${process.env.SERVICE_MEMBER}/clan/bymember/${memberId}`);

            next(new FetchSuccess(result, 'CLAN'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching clans'));
        }
    };

    //Clan invites

    createClanInvite = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const clan_invite: ClanInvite = req.body.clanInvite;

            const result = await axios.post(`${process.env.SERVICE_MEMBER}/claninvite/create`, {
                clan_invite,
            });
            next(new CreateSuccess(result, 'CLAN INVITE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a clan invite'));
        }
    };

    getClanInvite = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const clanId = req.params.clanId;

            const result = await axios.get(`${process.env.SERVICE_MEMBER}/claninvite/list/${clanId}`);
            next(new FetchSuccess(result, 'CLAN INVITE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a clan invite'));
        }
    };

    updateClanInvite = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const clanInvite: ClanInvite = req.body.clanInvite;

            const result = await axios.put(`${process.env.SERVICE_MEMBER}/claninvite/update`, {
                clanInvite,
            });
            next(new UpdateSuccess(result, 'CLAN INVITE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating a clan invite'));
        }
    };

    getClanInviteForReceiver = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const receiverId = req.params.receiverId;

            const result = await axios.get(`${process.env.SERVICE_MEMBER}/claninvite/byreceiverid/${receiverId}`);
            next(new FetchSuccess(result, 'CLAN INVITE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a clan invite'));
        }
    };

    deleteClanInvite = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const clanInviteId = req.params.clanInviteId;

            const result = await axios.delete(`${process.env.SERVICE_MEMBER}/claninvite/delete/${clanInviteId}`);

            next(new DeleteSuccess(result, 'CLAN INVITE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting a clan invite'));
        }
    };
}
