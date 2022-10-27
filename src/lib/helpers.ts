import axios from 'axios';
import { AccessResponse, AccessType } from '../controllers/amsController/utils/types';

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

enum AccessLevels {
    hidden = 0,
    view = 1,
    create_task = 2,
    manage_project = 3,
    manage_dao = 4,
}

export const getDAOAccessForRole = async (memberId: string, daoId: string): Promise<AccessResponse> => {
    try {
        const accessForMember = await axios.post(`${process.env.SERVICE_DAO}/access/formember`, {
            member_id: memberId,
            dao_id: daoId,
        });
        if (accessForMember.data === AccessType.MANAGE_DAO) {
            return {
                manage_dao: true,
                view: true,
                create_task: true,
                manage_project: true,
            };
        } else if (accessForMember.data === AccessType.MANAGE_PROJECT) {
            return {
                manage_dao: false,
                view: true,
                create_task: true,
                manage_project: true,
            };
        } else if (accessForMember.data === AccessType.VIEW) {
            return {
                manage_dao: false,
                view: true,
                create_task: false,
                manage_project: false,
            };
        } else if (accessForMember.data === AccessType.CREATE_TASK) {
            return {
                manage_dao: false,
                view: true,
                create_task: true,
                manage_project: false,
            };
        } else {
            return {
                manage_dao: false,
                view: false,
                create_task: false,
                manage_project: false,
            };
        }
    } catch (err: any) {
        return {
            manage_dao: false,
            view: false,
            create_task: false,
            manage_project: false,
        };
    }
};

export const getProjectAccess = async (memberId: string, projectId: string, daoId: string): Promise<AccessResponse> => {
    try {
        const roles = await getRolesForMember(memberId, daoId);
        let memberAccessLevel = '';

        const projectAccessForMember = await axios.post(`${process.env.SERVICE_PROJECT}/access/bymemberid`, {
            project_id: projectId,
            member_id: memberId,
            roles: roles,
        });

        const memberAccessForMember = await axios.post(`${process.env.SERVICE_DAO}/access/formember`, {
            member_id: memberId,
            dao_id: daoId,
        });

        let projectAccessLevel = '';

        if (projectAccessForMember.data === '') {
            projectAccessLevel = AccessType.VIEW;
            const highestAccessLevel = getAccessLevel(memberAccessForMember.data, 'view');
            memberAccessLevel = highestAccessLevel;
        } else {
            projectAccessLevel = projectAccessForMember.data;
            const highestAccessLevel = getAccessLevel(memberAccessForMember.data, projectAccessForMember.data);
            memberAccessLevel = highestAccessLevel;
        }

        if (memberAccessLevel === AccessType.MANAGE_PROJECT || memberAccessLevel === AccessType.MANAGE_DAO) {
            return {
                manage_dao: false,
                manage_project: true,
                view: true,
                create_task: true,
            };
        } else if (memberAccessLevel === AccessType.CREATE_TASK) {
            return {
                manage_dao: false,
                manage_project: false,
                view: true,
                create_task: true,
            };
        } else if (memberAccessLevel === AccessType.VIEW) {
            return {
                manage_dao: false,
                manage_project: false,
                view: true,
                create_task: false,
            };
        } else {
            return {
                manage_dao: false,
                manage_project: false,
                view: false,
                create_task: false,
            };
        }
    } catch (err: any) {
        return {
            manage_dao: false,
            view: false,
            create_task: false,
            manage_project: false,
        };
    }
};

export const getRolesForMember = async (memberId: string, daoId: string) => {
    try {
        const roleData = await axios.get(`${process.env.SERVICE_DAO}/role/listbymemberid/${daoId}/${memberId}`);

        let roles: string[] = [];

        if (roleData.data) {
            roles = roleData.data.roles.map((role: any) => role.role_id);
        } else {
            roles = [];
        }

        return roles;
    } catch (err) {
        return [];
    }
};

const getAccessLevel = (daoAccessLevel: keyof typeof AccessLevels, projectAccessLevel: keyof typeof AccessLevels) => {
    if (AccessLevels[daoAccessLevel] > AccessLevels[projectAccessLevel]) {
        return daoAccessLevel;
    } else {
        return projectAccessLevel;
    }
};
