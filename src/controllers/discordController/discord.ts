import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { FetchSuccess } from '../../helper/SuccessHandler';
import { getGuildsWithSteps } from '../../lib/guilds';
import { FetchMemberType } from '../memberController/utils/enums';

export class DiscordController {
    getEventsByGuildId = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const guildId: string = req.params.guildId;
            const response = await axios.get(`${process.env.SERVICE_DISCORD}/event/byguildid/${guildId}`);
            next(new FetchSuccess(response, 'EVENTS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching events'));
        }
    };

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
                next(new FetchSuccess(response, 'EVENTS'));
            }
            next(new FetchSuccess([], 'EVENTS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching events'));
        }
    };

    getMemberGuildsForOnboarding = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id = req.params.memberId;

            const { guildsInfo, memberGuilds } = await getGuildsWithSteps(member_id);

            next(new FetchSuccess({ guildsInfo, memberGuilds }, 'GUILDS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching events'));
        }
    };
}
