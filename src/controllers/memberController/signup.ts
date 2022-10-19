import axios from 'axios';
import { Request, Response } from 'express';
import { OnboardingFlowStep } from '../../utils/enums';
import { LinkType, ProjectType, Visibility } from '../projectController/utils/enums';
import { Project } from '../projectController/utils/types';
import { Discord, GuildForMember, GuildInfo, MapDiscordParams, Member, Onboarding, Social } from './utils/types';

export class SignupController {
    linkDiscord = async (req: Request, res: Response) => {
        try {
            const discord: Discord = req.body.discord;
            const memberId = req.body.memberId;
            let discord_data;
            let dao_data;

            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/creatediscord`, {
                member_id: memberId,
                discord,
            });

            if (result.status === 200) {
                try {
                    discord_data = await axios.get(
                        `${process.env.SERVICE_DISCORD}/discord/guildforuser/${discord.discord_user_id}`
                    );
                } catch (err: any) {
                    if (err.response) {
                        discord_data = null;
                    } else if (err.request) {
                        return res.status(500).send({
                            message: 'Error while requesting data from discord',
                            error: JSON.stringify(err),
                        });
                    }
                }

                console.log(discord_data);
                if (discord_data && discord_data.data) {
                    try {
                        const data: GuildForMember[] = discord_data.data;
                        let guilds: GuildInfo[] = [];
                        data.forEach((member: GuildForMember) => {
                            const guild: GuildInfo = {
                                guild_id: member.guild_id,
                                discord_roles: member.roles,
                            };
                            guilds.push(guild);
                        });

                        console.log(guilds);
                        const payload: MapDiscordParams = {
                            member_id: memberId,
                            guild_info: guilds,
                        };
                        const result = await axios.post(`${process.env.SERVICE_DAO}/member/mapdiscord`, payload);
                        console.log(result);
                    } catch (err) {
                        console.log(err);
                        return res.status(500).send({
                            message: 'Error while requesting data from dao',
                            error: JSON.stringify(err),
                        });
                    }

                    try {
                        dao_data = await axios.get(`${process.env.SERVICE_DAO}/dao/bymemberid/${memberId}`);
                    } catch (err: any) {
                        if (err.response) {
                            dao_data = null;
                        } else {
                            return res.status(500).send({
                                message: 'Error while requesting data',
                                error: JSON.stringify(err),
                            });
                        }
                    }

                    const onboardingResult = await axios.post(`${process.env.SERVICE_ACTIVITY}/onboarding/member/add`, {
                        member_id: memberId,
                        step_id: OnboardingFlowStep.INTEGRATIONS,
                        value: {
                            daoData: dao_data?.data.dao,
                            discord: discord,
                        },
                    });
                }

                return res.status(201).send({
                    message: 'Discord linked successfully',
                    data: {
                        discord: discord,
                        daoData: dao_data?.data.dao,
                    },
                });
            }
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({ message: 'Failed to link discord', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Error while requesting data', error: JSON.stringify(err) });
            }
        }
    };

    completeMemberOnboarding = async (req: Request, res: Response) => {
        //uodate member
        try {
            const member: Member = req.body.member;
            const socials: Social[] = req.body.socials;
            const onBoarding: Onboarding = req.body.onBoarding;
            let project_id: string = '';
            console.log(member, socials, onBoarding);

            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/update`, {
                member,
            });

            console.log(result.status);

            if (result.status === 200) {
                try {
                    const socialResult = await axios.post(`${process.env.SERVICE_MEMBER}/social/create`, {
                        socials,
                    });

                    const onBoardingResult = await axios.post(`${process.env.SERVICE_MEMBER}/onboarding/update`, {
                        onBoarding,
                    });

                    const project: Project = {
                        link_id: member.member_id,
                        type: LinkType.MEMBER,
                        project_type: ProjectType.INTERNAL,
                        title: 'My Project',
                        description: 'My Personal Project Board',
                        visibility: Visibility.PRIVATE,
                        created_by: member.member_id,
                        completed: false,
                    };

                    const projectResult = await axios.post(`${process.env.SERVICE_PROJECT}/project/create`, {
                        project,
                    });

                    project_id = projectResult.data.project_id;
                } catch (err) {
                    return res.status(500).send({
                        message: 'Error while requesting data for member social and onboarding update',
                        error: JSON.stringify(err),
                    });
                }
            }

            const onboardingResult = await axios.post(`${process.env.SERVICE_ACTIVITY}/onboarding/member/add`, {
                member_id: member.member_id,
                step_id: OnboardingFlowStep.ONBOARDING_COMPLETE,
                value: {
                    member: member,
                    socials: socials,
                    onBoarding: onBoarding,
                },
            });

            return res.status(201).send({
                message: 'Member onboarding completed successfully',
                data: {
                    member,
                    socials,
                    onBoarding,
                    project_id,
                },
            });
        } catch (err: any) {
            console.log(err);
            if (err.response) {
                return res
                    .status(400)
                    .send({ message: 'Failed to complete member onboarding', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Error while requesting data', error: JSON.stringify(err) });
            }
        }
    };
}
