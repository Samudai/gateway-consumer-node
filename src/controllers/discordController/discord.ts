import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { getGuildsWithSteps } from '../../lib/guilds';
import { FetchSuccess } from '../../lib/helper/Responsehandler';
import { FetchMemberType } from '../memberController/utils/enums';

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
}
