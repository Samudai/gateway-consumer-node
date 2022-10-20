import axios from 'axios';
import { Request, Response } from 'express';
import { FetchMemberType } from '../memberController/utils/enums';

export class DiscordController {
    getEventsByGuildId = async (req: Request, res: Response) => {
        try {
            const guildId: string = req.params.guildId;
            const response = await axios.get(`${process.env.SERVICE_DISCORD}/event/byguildid/${guildId}`);
            return res.status(200).send({
                message: 'Events fetched successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Discussion creation failed!',
                    error: err.response.data,
                });
            } else if (err) {
                return res.status(500).send({
                    message: 'Error while requesting data from discussion',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    getEventsByMemberId = async (req: Request, res: Response) => {
        try {
            const memberId = req.params.memberId;
            const memberResponse = await axios.post(`${process.env.SERVICE_MEMBER}/member/fetch`, {
                type: FetchMemberType.MEMBER_ID,
                member_id: memberId
            });

            // todo: check the logic of validating discord response
            const memberData = memberResponse.data.member;
            if (memberData.discord?.discord_user_id) {
                const userId: string = memberData.discord.discord_user_id;

                const response = await axios.get(`${process.env.SERVICE_DISCORD}/event/byuserid/${userId}`);
                return res.status(200).send({
                    message: 'Events fetched successfully',
                    data: response.data,
                });
            }
            return res.status(200).send({
                message: 'Events fetched successfully',
                data: [],
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Discussion update failed!',
                    error: err.response.data,
                });
            } else if (err) {
                return res.status(500).send({
                    message: 'Error while requesting data from discussion',
                    error: JSON.stringify(err),
                });
            }
        }
    };
}
