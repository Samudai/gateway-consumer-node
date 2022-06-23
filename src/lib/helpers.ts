import axios from 'axios';
import { Roles } from '../utils/types';

export const mapRolesToUsers = async (discordGuilds: any) => {
  //const roles: Roles[]

  for (let i = 0; i < discordGuilds.length; i++) {
    const result = await axios.post(`${process.env.SERVICE_AMS}/access/getaccess/members`, {
      roleIds: discordGuilds[i].roles,
    });
    discordGuilds[i].roles = result.data.data;
  }

  return discordGuilds;
};
