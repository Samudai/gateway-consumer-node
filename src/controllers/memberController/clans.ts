import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import {
    AddSuccess,
    BadGateway,
    CreateSuccess,
    DeleteSuccess,
    FetchSuccess,
    UniversalSuccess,
    UpdateSuccess,
} from '../../lib/helper/Responsehandler';
import { ClanRole, FetchMemberType } from './utils/enums';
import { Clan, ClanInvite, ClanMember, ClanMemberInfo, ClanProjectInfo, ClanResponse, ClanView } from './utils/types';
export class ClansController {
    /**
     * POST /api/clan/create
     * @summary createClan
     * @tags clan
     * @security BasicAuth
     * @param {Clan} request.body.required - Clan type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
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

            return new CreateSuccess(res, 'CLAN', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a clan'));
        }
    };

    /**
     * POST /api/clan/addmember
     * @summary addClanMember
     * @tags clan
     * @security BasicAuth
     * @param {ClanMember} request.body.required - ClanMember type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    addClanMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const clan_member: ClanMember = req.body.clanMember;

            const result = await axios.post(`${process.env.SERVICE_MEMBER}/clan/addmember`, {
                clan_member,
            });
            return new AddSuccess(res, 'CLAN', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while adding a clan member'));
        }
    };

    /**
     * GET /api/clan/get/{clanId}
     * @summary getClan
     * @tags clan
     * @security BasicAuth
     * @param {string} clanId.path - Enter a clanId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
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
                return new FetchSuccess(res, 'CLAN', clanResponse!);
            } else {
                return new BadGateway(res, 'CLAN Finding');
            }
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a clan'));
        }
    };

    /**
     * POST /api/clan/update
     * @summary updateClan
     * @tags clan
     * @security BasicAuth
     * @param {Clan} request.body.required - Clan type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateClan = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const clan: Clan = req.body.clan;

            const result = await axios.put(`${process.env.SERVICE_MEMBER}/clan/update`, {
                clan,
            });
            return new UpdateSuccess(res, 'CLAN', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating a clan'));
        }
    };

    /**
     * DELETE /api/clan/delete/{clanId}
     * @summary deleteClan
     * @tags clan
     * @security BasicAuth
     * @param {string} clanId.path - Enter a clanId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteClan = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const clanId = req.params.clanId;

            const result = await axios.delete(`${process.env.SERVICE_MEMBER}/clan/${clanId}`);
            return new DeleteSuccess(res, 'CLAN', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a clan'));
        }
    };

    /**
     * DELETE /api/clan/removemember/{clanId}/{memberId}
     * @summary removeClanMember
     * @tags clan
     * @security BasicAuth
     * @param {string} clanId.path - Enter a clanId
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    removeClanMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id: string = req.params.memberId;
            const clan_id: string = req.params.clanId;

            const result = await axios.delete(
                `${process.env.SERVICE_MEMBER}/clan/removemember/${clan_id}/${member_id}`
            );
            return new UniversalSuccess(res, 'CLAN MEMBER removed', result.data);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while removing a clan member'));
        }
    };

    /**
     * GET /api/clan/get/bymember/{memberId}
     * @summary getClansByMember
     * @tags clan
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getClansByMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;

            const result = await axios.get(`${process.env.SERVICE_MEMBER}/clan/bymember/${memberId}`);

            return new FetchSuccess(res, 'CLAN', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching clans'));
        }
    };

    /**
     * POST /api/clan/invite/create
     * @summary createClanInvite
     * @tags clan
     * @security BasicAuth
     * @param {ClanInvite} request.body.required - ClanInvite type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    //Clan invites
    createClanInvite = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const clan_invite: ClanInvite = req.body.clanInvite;

            const result = await axios.post(`${process.env.SERVICE_MEMBER}/claninvite/create`, {
                clan_invite,
            });
            return new CreateSuccess(res, 'CLAN INVITE', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a clan invite'));
        }
    };

    /**
     * GET /api/clan/invite/get/{clanId}
     * @summary getClanInvite
     * @tags clan
     * @security BasicAuth
     * @param {string} clanId.path - Enter a clanId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getClanInvite = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const clanId = req.params.clanId;

            const result = await axios.get(`${process.env.SERVICE_MEMBER}/claninvite/list/${clanId}`);
            return new FetchSuccess(res, 'CLAN INVITE', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a clan invite'));
        }
    };

    /**
     * POST /api/clan/invite/update
     * @summary updateClanInvite
     * @tags clan
     * @security BasicAuth
     * @param {ClanInvite} request.body.required - ClanInvite type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateClanInvite = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const clanInvite: ClanInvite = req.body.clanInvite;

            const result = await axios.put(`${process.env.SERVICE_MEMBER}/claninvite/update`, {
                clanInvite,
            });
            return new UpdateSuccess(res, 'CLAN INVITE', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating a clan invite'));
        }
    };

    /**
     * GET /api/clan/invite/receiver/{receiverId}
     * @summary getClanInviteForReceiver
     * @tags clan
     * @security BasicAuth
     * @param {string} receiverId.path - Enter a receiverId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getClanInviteForReceiver = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const receiverId = req.params.receiverId;

            const result = await axios.get(`${process.env.SERVICE_MEMBER}/claninvite/byreceiverid/${receiverId}`);
            return new FetchSuccess(res, 'CLAN INVITE', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a clan invite'));
        }
    };

    /**
     * DELETE /api/clan/invite/delete/{inviteId}
     * @summary getClanInviteForReceiver
     * @tags clan
     * @security BasicAuth
     * @param {string} inviteId.path - Enter a inviteId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteClanInvite = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const clanInviteId = req.params.clanInviteId;

            const result = await axios.delete(`${process.env.SERVICE_MEMBER}/claninvite/delete/${clanInviteId}`);

            return new DeleteSuccess(res, 'CLAN INVITE', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a clan invite'));
        }
    };
}
