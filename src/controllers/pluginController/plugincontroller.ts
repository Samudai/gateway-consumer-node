import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import { mapMemberToUsername } from '../../lib/memberUtils';
import { PluginType } from './utils/enums';
import { Plugin } from './utils/types';

export class PluginController {
    /**
     * GET /api/plugin/list/dao/{linkId}
     * @summary getPluginListForDAO
     * @tags plugin
     * @security BasicAuth
     * @param {string} linkId.path - Enter a linkId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getPluginListForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const link_id = req.params.linkId;
            const pluginList: Plugin[] = [];

            //notion
            const notionResult = await axios.get(`${process.env.SERVICE_PLUGIN}/plugins/notion/exists/${link_id}`);
            pluginList.push({
                pluginType: PluginType.NOTION,
                connected: notionResult.data.exists,
            });

            const gcalResult = await axios.get(`${process.env.SERVICE_PLUGIN}/plugins/gcal/exists/${link_id}`);
            pluginList.push({
                pluginType: PluginType.GCAL,
                connected: gcalResult.data.exists,
                value: gcalResult.data.email,
            });

            const githubResult = await axios.get(`${process.env.SERVICE_PLUGIN}/plugins/githubapp/exists/${link_id}`);
            pluginList.push({
                pluginType: PluginType.GITHUBAPP,
                connected: githubResult.data.exists,
                value: githubResult.data.username,
            });

            const twitterResult = await axios.get(`${process.env.SERVICE_TWITTER}/twitter/verified/${link_id}`);
            if (twitterResult.data.data) {
                pluginList.push({
                    pluginType: PluginType.TWITTER,
                    connected: true,
                    value: twitterResult.data.data.twitter.username,
                });
            } else {
                pluginList.push({
                    pluginType: PluginType.TWITTER,
                    connected: false,
                });
            }

            const daoResult = await axios.get(`${process.env.SERVICE_DAO}/dao/${link_id}`);
            daoResult.data.dao.guild_id !== ''
                ? pluginList.push({
                      pluginType: PluginType.DISCORD,
                      connected: true,
                      value: daoResult.data.dao.name,
                  })
                : pluginList.push({
                      pluginType: PluginType.DISCORD,
                      connected: false,
                  });
            daoResult.data.dao.snapshot
                ? pluginList.push({
                      pluginType: PluginType.SNAPSHOT,
                      connected: true,
                      value: daoResult.data.dao.snapshot,
                  })
                : pluginList.push({
                      pluginType: PluginType.SNAPSHOT,
                      connected: false,
                  });

            const daoProviders = await axios.get(`${process.env.SERVICE_DAO}/provider/list/${link_id}`);
            if (daoProviders.data.provider_list) {
                const gnosisProvider = daoProviders.data.provider_list.find(
                    (provider: any) => provider.provider_type === 'gnosis'
                );
                if (gnosisProvider) {
                    pluginList.push({
                        pluginType: PluginType.GNOSIS,
                        connected: true,
                        value: gnosisProvider.address,
                    });
                } else {
                    pluginList.push({
                        pluginType: PluginType.GNOSIS,
                        connected: false,
                    });
                }
            } else {
                pluginList.push({
                    pluginType: PluginType.GNOSIS,
                    connected: false,
                });
            }

            return res.status(200).send({
                message: 'Plugin List',
                data: pluginList,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Plugin List failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from Plugins',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    /**
     * GET /api/plugin/list/member/{memberId}
     * @summary getPluginListForMember
     * @tags plugin
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getPluginListForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id = req.params.memberId;
            const pluginList: Plugin[] = [];

            //notion
            const notionResult = await axios.get(`${process.env.SERVICE_PLUGIN}/plugins/notion/exists/${member_id}`);
            pluginList.push({
                pluginType: PluginType.NOTION,
                connected: notionResult.data.exists,
            });

            const gcalResult = await axios.get(`${process.env.SERVICE_PLUGIN}/plugins/gcal/exists/${member_id}`);
            pluginList.push({
                pluginType: PluginType.GCAL,
                connected: gcalResult.data.exists,
                value: gcalResult.data.email,
            });

            const githubResult = await axios.get(`${process.env.SERVICE_PLUGIN}/plugins/github/exists/${member_id}`);
            pluginList.push({
                pluginType: PluginType.GITHUB,
                connected: githubResult.data.exists,
                value: githubResult.data.username,
            });

            // const memberInfo = await mapMemberToUsername(member_id);
            // if (memberInfo) {
            //     pluginList.push({
            //         pluginType: PluginType.DISCORD,
            //         connected: true,
            //         value: memberInfo.discord.username,
            //     });
            // }

            const discordId = await axios.get(`${process.env.SERVICE_MEMBER}/member/fetch/discordid/${member_id}`);
            const discordResult = await axios.get(`${process.env.SERVICE_PLUGIN}/plugins/discord/exists/${discordId.data.discord_user_id}`);
            pluginList.push({
                pluginType: PluginType.DISCORD,
                connected: discordResult.data.exists,
                value: discordResult.data.username,
            });

            // const twitterResult = await axios.get(`${process.env.SERVICE_TWITTER}/twitter/verified/${link_id}`);
            // if (twitterResult.data.data) {
            //     pluginList.push({
            //         pluginType: PluginType.TWITTER,
            //         connected: true,
            //         value: twitterResult.data.data.twitter.username,
            //     });
            // } else {
            //     pluginList.push({
            //         pluginType: PluginType.TWITTER,
            //         connected: false,
            //     });
            // }

            return res.status(200).send({
                message: 'Plugin List',
                data: pluginList,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Plugin List failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from Plugins',
                    error: JSON.stringify(err),
                });
            }
        }
    };
}
