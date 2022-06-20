import axios from 'axios';
import { Roles } from '../utils/types';

export const mapRolesToUsers = async (discordGuilds: any) => {
  //const roles: Roles[]

  for (let i = 0; i < discordGuilds.length; i++) {
    const result = await axios.get(`${process.env.SERVICE_AMS}/access/getall/${discordGuilds[i].guildId}`);
    const accessRoles: Roles[] = result.data.data;
    const discordRoles: any = discordGuilds[i].roles;
    discordRoles.map((discordRole: string) => {
      accessRoles.find((accessRole: Roles) => {
        if (accessRole.role_id === discordRole) {
          discordGuilds[i].roles.push(accessRole);
        }
      });
    });
  }

  return discordGuilds;
};
