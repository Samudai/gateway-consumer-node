import axios from 'axios';
import { AccessType } from '../controllers/amsController/utils/types';

// export const mapRolesToUsers = async (discordGuilds: any) => {
//   //const roles: Roles[]

//   for (let i = 0; i < discordGuilds.length; i++) {
//     const result = await axios.post(`${process.env.SERVICE_ACCESS}/access/getaccess/members`, {
//       roleIds: discordGuilds[i].roles,
//     });
//     discordGuilds[i].roles = result.data.data;
//   }

//   return discordGuilds;
// };

// export const getAccessRoles = async (memberId: string, daoId: any) => {
//   try {
//     //1st fetch all roles for the user from service_discord
//     const rolesForMember = await axios.get(`${process.env.SERVICE_DAO}/role/list/${daoId}/${memberId}`);

//     if (rolesForMember.data) {
//       const adminAccessRole = rolesForMember.data.roles.find((role: any) => role.admin === true);
//       if (adminAccessRole) {
//         return {
//           admin: true,
//           view_access: true,
//         };
//       } else {
//         return { view_access: true };
//       }
//     } else {
//       return { admin: false, view_access: false };
//     }
//   } catch (err: any) {
//     console.log('error getting access roles', err);
//     return { admin: false, view_access: false };
//   }

// };

export const getAccessForRole = async (memberId: string, daoId: string, accessType: AccessType) => {
    try {
        const accessForMember = await axios.get(`${process.env.SERVICE_DAO}/access/list/${daoId}/${memberId}`);
        if (accessForMember.data) {
            const accessRole = accessForMember.data.access.find((access: any) => access.access === accessType);
            if (accessRole) {
                return true;
            } else {
                return false;
            }
        }
    } catch (err: any) {
        console.log('error getting access for role', err);
        return false;
    }
};


export const getProjectAccess = async (memberId: string, projectId: string, daoId: string) => { 
    try {
        const accessForMember = await axios.get(`${process.env.SERVICE_DAO}/access/list/${projectId}/${memberId}`);
        if (accessForMember.data) {
            const accessRole = accessForMember.data.access.find((access: any) => access.access === 'project');
            if (accessRole) {
                return true;
            } else {
                return false;
            }
        }
    } catch (err: any) {
        console.log('error getting access for role', err);
        return false;
    }
}