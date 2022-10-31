import axios from 'axios';
import { Request, Response } from 'express';
import { getGuildsWithSteps } from '../../lib/guilds';
import { Guilds } from '../../utils/types';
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
                    message: 'Something went wrong while fetching events',
                    error: err.response.data,
                });
            } else if (err) {
                return res.status(500).send({
                    message: 'Internal server error',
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
                member_id: memberId,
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
                    message: 'Something went wrong while fetching events',
                    error: err.response.data,
                });
            } else if (err) {
                return res.status(500).send({
                    message: 'Internal server error',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    getMemberGuildsForOnboarding = async (req: Request, res: Response) => {
        try {
            const member_id = req.params.memberId;

            // const memberGuildsResult = await axios.get(`${process.env.SERVICE_DISCORD}/guilds/${member_id}`);

            const guilds: Guilds[] = [
                {
                    id: '505562138518224906',
                    name: 'ZΞD RUN',
                    icon: 'a_f8184e5f705583814ca57f8b25752d95',
                    owner: false,
                    permissions: 36768768,
                    features: [
                        'DISCOVERABLE',
                        'PRIVATE_THREADS',
                        'TEXT_IN_VOICE_ENABLED',
                        'NEWS',
                        'ROLE_ICONS',
                        'SEVEN_DAY_THREAD_ARCHIVE',
                        'ANIMATED_BANNER',
                        'PREVIEW_ENABLED',
                        'INVITE_SPLASH',
                        'THREADS_ENABLED',
                        'ENABLED_DISCOVERABLE_BEFORE',
                        'COMMUNITY',
                        'THREE_DAY_THREAD_ARCHIVE',
                        'AUTO_MODERATION',
                        'VANITY_URL',
                        'MEMBER_VERIFICATION_GATE_ENABLED',
                        'NEW_THREAD_PERMISSIONS',
                        'BANNER',
                        'ANIMATED_ICON',
                        'MEMBER_PROFILES',
                    ],
                    permissions_new: '6479219712',
                },
                {
                    id: '864800364960546836',
                    name: 'Solana India',
                    icon: '4184d05a9c77f546ea6de5e78a9a0ca5',
                    owner: false,
                    permissions: 104189504,
                    features: ['NEW_THREAD_PERMISSIONS', 'TEXT_IN_VOICE_ENABLED'],
                    permissions_new: '1069551046208',
                },
                {
                    id: '1033320801212039209',
                    name: "yathishram_'s server",
                    icon: null,
                    owner: true,
                    permissions: 2147483647,
                    features: [],
                    permissions_new: '4398046511103',
                },
            ];

            const { guildsInfo, memberGuilds } = await getGuildsWithSteps(guilds);

            return res.status(200).send({
                message: 'Guilds fetched successfully',
                data: {
                    guildsInfo,
                    memberGuilds,
                },
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Something went wrong while fetching events',
                    error: err.response.data,
                });
            } else if (err) {
                return res.status(500).send({
                    message: 'Internal server error',
                    error: JSON.stringify(err),
                });
            }
        }
    };
}
