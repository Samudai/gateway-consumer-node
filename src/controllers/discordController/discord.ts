import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { getGuildsWithSteps } from '../../lib/guilds';
import { DeleteSuccess, FetchSuccess, UniversalSuccess } from '../../lib/helper/Responsehandler';
import { FetchMemberType } from '../memberController/utils/enums';
import { MemberDiscord } from '../memberController/utils/types';

export class DiscordController {
    /**
     * GET /api/discord/get/events/byguild/{guildId}
     * @summary getEventsByGuildId
     * @tags discord
     * @security BasicAuth
     * @param {string} guildId.path - Enter a guildId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getEventsByGuildId = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const guildId: string = req.params.guildId;
            const response = await axios.get(`${process.env.SERVICE_DISCORD}/event/byguildid/${guildId}`);
            return new FetchSuccess(res, 'Events', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching events'));
        }
    };

    /**
     * GET /api/discord/get/events/bymember/{memberId}
     * @summary getEventsByMemberId
     * @tags discord
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getEventsByMemberId = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const memberResponse = await axios.post(`${process.env.SERVICE_MEMBER}/member/fetch`, {
                type: FetchMemberType.MEMBER_ID,
                member_id: memberId,
            });

            // todo: check the logic of validating discord response
            const memberData = memberResponse.data.member;
            if (memberData.discord?.discord_user_id) {
                const userId: string = memberData.discord.discord_user_id;

                const response = await axios.get(`${process.env.SERVICE_DISCORD}/event/byuserid/${userId}`);
                return new FetchSuccess(res, 'EVENTS', response);
            }
            return new FetchSuccess(res, 'Events', []);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching events'));
        }
    };

    /**
     * GET /api/discord/get/guilds/{memberId}
     * @summary getMemberGuildsForOnboarding
     * @tags discord
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getMemberGuildsForOnboarding = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id = req.params.memberId;

            const { guildsInfo, memberGuilds } = await getGuildsWithSteps(member_id);

            return new FetchSuccess(res, 'Guilds', { guildsInfo, memberGuilds });
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching events'));
        }
    };

    disconnectDiscord = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId: string = req.params.memberId;
            const discordId = await axios.get(`${process.env.SERVICE_MEMBER}/member/fetch/discordid/${memberId}`);
            console.log(discordId.data.discord_user_id);
            const result = await axios.delete(
                `${process.env.SERVICE_DISCORD}/discord/disconnect/${memberId}/${discordId.data.discord_user_id}`
            );
            return new DeleteSuccess(res, 'Disconnect', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while Disconnecting Discord'));
        }
    };

    reconnectDiscord = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.body.memberId;
            const code = req.body.code;
            const redirectUri = req.body.redirectUri;

            const discordResult = await axios.post(`${process.env.SERVICE_DISCORD}/discord/authuser`, {
                member_id: memberId,
                auth_code: code,
                redirect_uri: redirectUri,
            });

            const discord: MemberDiscord = discordResult.data.user_data;

            const result = await axios.post(`${process.env.SERVICE_DISCORD}/member/addmembers`, {
                members : [
                    discord,
                ]
            })
            if(!result){
                res.status(500).send({
                    message : 'Error adding member'
                })
            }

            return res.status(201).send({
                message: 'Discord reconnected successfully',
                data: discord
            });
        }
        catch (err: any) {
            return next(new ErrorException(err, 'Error while Reconnecting Discord'));
        }
    }

    // reconnectDiscord = async (req: Request, res:Response, next:NextFunction) => {
    //     try{

    //     }catch (err: any) {
    //         return next(new ErrorException(err, 'Error while Reconnecting Discord'));
    //     }
    // }
}
