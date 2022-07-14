import axios from 'axios';

export const mapRolesToUsers = async (discordGuilds: any) => {
  //const roles: Roles[]

  for (let i = 0; i < discordGuilds.length; i++) {
    const result = await axios.post(`${process.env.SERVICE_ACCESS}/access/getaccess/members`, {
      roleIds: discordGuilds[i].roles,
    });
    discordGuilds[i].roles = result.data.data;
  }

  return discordGuilds;
};

export const getAccessRoles = async (memberDiscordId: string, guildId: any) => {
  //1st fetch all roles for the user from service_discord
  const guildsForMember = await axios.get(`${process.env.SERVICE_DISCORD}/discord/guildformember/${memberDiscordId}`);
  if (guildsForMember.data) {
    const currentGuild = guildsForMember.data.find((guild: any) => guild.guildId === guildId);
    if (currentGuild !== undefined) {
      const accessRoles = await axios.post(`${process.env.SERVICE_ACCESS}/access/getaccess/members`, {
        roleIds: currentGuild.roles,
      });
      const adminAccessRole = accessRoles.data.data.find((role: any) => role.admin === true);
      if (adminAccessRole) {
        return { admin: true, view_access: true };
      } else {
        return { view_access: true };
      }
    } else {
      return { admin: false, view_access: false };
    }
  } else {
    return { admin: false, view_access: false };
  }
};
