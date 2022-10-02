import axios from 'axios';
import { Request, Response } from 'express';
import { PluginType } from './utils/enums';
import { Plugin } from './utils/types';

export class PluginController {
    getPluginList = async (req: Request, res: Response) => {
        try {
            const link_id = req.params.link_id;
            const pluginList: Plugin[] = [];

            //notion
            const notionResult = await axios.get(`${process.env.SERVICE_PLUGIN}/plugins/notion/exists/${link_id}`);
            pluginList.push({
                pluginType: PluginType.NOTION,
                connected: notionResult.data,
            });

            const gcalResult = await axios.get(`${process.env.SERVICE_PLUGIN}/plugins/gcal/exists/${link_id}`);
            pluginList.push({
                pluginType: PluginType.GCAL,
                connected: gcalResult.data,
            });

            // const githubResult = await axios.get(`${process.env.SERVICE_PLUGIN}/plugins/github/exists/${link_id}`);
            // pluginList.push({
            //     pluginType: PluginType.GITHUB,
            //     connected: githubResult.data,
            // });

            const twitterResult = await axios.get(`${process.env.SERVICE_TWITTER}/plugins/twitter/verified/${link_id}`);
            if (twitterResult.data.verified) {
                pluginList.push({
                    pluginType: PluginType.TWITTER,
                    connected: true,
                });
            } else {
                pluginList.push({
                    pluginType: PluginType.TWITTER,
                    connected: false,
                });
            }

            const daoResult = await axios.get(`${process.env.SERVICE_DAO}/dao/${link_id}`);
            daoResult.data.guild_id
                ? pluginList.push({
                      pluginType: PluginType.DISCORD,
                      connected: true,
                  })
                : pluginList.push({
                      pluginType: PluginType.DISCORD,
                      connected: false,
                  });
            daoResult.data.snapshot
                ? pluginList.push({
                      pluginType: PluginType.SNAPSHOT,
                      connected: true,
                  })
                : pluginList.push({
                      pluginType: PluginType.SNAPSHOT,
                      connected: false,
                  });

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
                    error: JSON.stringify(err.request),
                });
            }
        }
    };
}
