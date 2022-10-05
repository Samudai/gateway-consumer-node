import axios from 'axios';
import { Request, Response } from 'express';
import { LinkType, ProjectType, Visibility } from '../projectController/utils/enums';
import { Project } from '../projectController/utils/types';
import { Discord, Member, Onboarding, Social } from './utils/types';

export class SignupController {
    linkDiscord = async (req: Request, res: Response) => {
        try {
            const discord: Discord = req.body.discord;
            const memberId = req.body.memberId;
            let discord_data;
            let dao_data;
            let daoIds: string[] = [];
            let daoRoles: string[] = [];
            let personal_project_id: string;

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
                            error: JSON.stringify(err.request),
                        });
                    }
                }
                console.log(discord_data?.data);
                if (discord_data && discord_data.data) {
                    try {
                        for (let i = 0; i < discord_data.data.length; i++) {
                            const result = await axios.get(
                                `${process.env.SERVICE_DAO}/dao/byguildid/${discord_data.data[i].guildId}`
                            );
                            console.log(result.data.dao);
                            if (result.data.dao) {
                                daoIds.push(result.data.dao.dao_id);
                                daoRoles[result.data.dao.dao_id] = discord_data.data[i].roles;
                            }
                        }
                    } catch (err) {
                        console.log(err);
                        return res.status(500).send({
                            message: 'Error while requesting data from dao',
                            error: JSON.stringify(err),
                        });
                    }

                    try {
                        const members: any = [];
                        daoIds.map((daoId: any) => {
                            members.push({
                                dao_id: daoId,
                                member_id: memberId,
                            });
                        });

                        const result = await axios.post(`${process.env.SERVICE_DAO}/member/createbulk`, {
                            members,
                        });
                    } catch (err) {
                        return res.status(500).send({
                            message: 'Error while requesting data from dao member',
                            error: JSON.stringify(err),
                        });
                    }

                    try {
                        const daoMemberRoles: any = [];
                        daoIds.map((daoId: any) => {
                            daoMemberRoles.push({
                                dao_id: daoId,
                                member_id: memberId,
                                discord_role_id: daoRoles[daoId],
                            });
                        });
                        const result = await axios.post(`${process.env.SERVICE_DAO}/memberrole/creatediscord`, {
                            dao_member_roles: daoMemberRoles,
                        });
                    } catch (err) {
                        return res.status(500).send({
                            message: 'Error while requesting data from dao member role',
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
                return res.status(404).send({ message: 'Failed to link discord', error: err.response.data });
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
            if (err.response) {
                return res
                    .status(404)
                    .send({ message: 'Failed to complete member onboarding', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Error while requesting data', error: JSON.stringify(err) });
            }
        }
    };
}
