import {
    DAO,
    DAOSocial,
    Dashboard,
    MemberDAOView,
    MembersEnums,
    Project,
    ProjectEnums,
} from '@samudai_xyz/gateway-consumer-types';
import axios from 'axios';
import { Request, Response } from 'express';
import { redis } from '../../config/redisConfig';
import { getDAOForMember, getDAOInfo } from '../../lib/daoHelpers';
import { upload } from '../../lib/profilePhotoUpload';

const TTL = 900;
export class DAOProfileController {
    createDAOProfile = async (req: Request, res: Response) => {
        try {
            const daoProfile: DAO = req.body.daoProfile;
            const result = await axios.post(`${process.env.SERVICE_DAO}/dao/create`, {
                dao: daoProfile,
            });

            // Store the DAO profile data in Redis cache
            await redis.setex(`dao:${result.data.dao_id}`, TTL, JSON.stringify(result.data));

            return res.status(200).send({
                message: 'DAO created successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                // If DB write fails, remove the cache entry
                await redis.del(`dao:${req.body.daoProfile.dao_id}`);
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while creating a DAO', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getDAOProfile = async (req: Request, res: Response) => {
        try {
            const daoId = req.params.daoId;

            // Try to get the DAO profile from Redis cache
            let daoProfile = await redis.get(`dao:${daoId}`);

            if (!daoProfile) {
                // If the DAO profile is not available in Redis, fetch it from the database
                const result = await axios.get(`${process.env.SERVICE_DAO}/dao/${daoId}`);

                // Store the DAO profile in Redis for future requests
                await redis.setex(`dao:${daoId}`, TTL, JSON.stringify(result.data));

                daoProfile = result.data;
            } else {
                // Parse the daoProfile data from Redis
                daoProfile = JSON.parse(daoProfile);
            }

            return res.status(200).send({
                message: 'DAO fetched successfully',
                data: daoProfile,
            });
        } catch (err: any) {
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del(`dao:${req.params.daoId}`);
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching a DAO', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getDAObyGuildId = async (req: Request, res: Response) => {
        try {
            const guildId = req.params.guildId;
            const key = `dao:${guildId}`;

            // Try to get the DAO from Redis
            const cachedDAO = await redis.get(key);
            let daoResponse = cachedDAO ? JSON.parse(cachedDAO) : null;

            if (!daoResponse) {
                // If the DAO is not available in Redis, fetch it from the database
                const result = await axios.get(`${process.env.SERVICE_DAO}/dao/byguildid/${guildId}`);

                if (result.data.dao) {
                    daoResponse = {
                        message: 'DAO fetched successfully',
                        data: result.data,
                    };

                    // Store the DAO in Redis for future requests with a TTL
                    await redis.setex(key, TTL, JSON.stringify(daoResponse));
                } else {
                    daoResponse = {
                        message: 'DAO fetched successfully',
                        data: null,
                    };
                }
            }

            return res.status(200).send(daoResponse);
        } catch (err: any) {
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del(`dao:${req.params.guildId}`);
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching a dao', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getDAOForMember = async (req: Request, res: Response) => {
        try {
            const memberId = req.params.memberId;
            const key = `dao_member:${memberId}`;

            // Try to get the DAO from Redis
            const cachedDAO = await redis.get(key);
            let daoResponse = cachedDAO ? JSON.parse(cachedDAO) : null;

            if (!daoResponse) {
                // DAO is not available in Redis, hence fetch from DB
                const result = await getDAOForMember(memberId);

                daoResponse = {
                    message: 'DAO fetched successfully',
                    data: result,
                };

                // Store the DAO in Redis for future requests with a TTL
                await redis.setex(key, TTL, JSON.stringify(daoResponse));
            }

            return res.status(200).send(daoResponse);
        } catch (err: any) {
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del(`dao_member:${req.params.memberId}`);
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching a dao', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateDAOProfile = async (req: Request, res: Response) => {
        try {
            const daoProfile: DAO = req.body.daoProfile;
            const socials: DAOSocial[] = req.body.socials;
            const result = await axios.post(`${process.env.SERVICE_DAO}/dao/update`, {
                dao: daoProfile,
            });

            if (result.status === 200) {
                // Update the dao profile data in Redis
                await redis.setex(`dao:${daoProfile.dao_id}`, TTL, JSON.stringify(result.data));
            }

            if (socials) {
                try {
                    const socialUpdateResult = await axios.post(`${process.env.SERVICE_DAO}/social/update`, {
                        social: socials,
                    });
                } catch (err: any) {
                    if (err.response) {
                        return res.status(err.response.status).send({
                            message: 'Something went wrong while updating socials of the dao',
                            error: err.response.data,
                        });
                    } else {
                        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                    }
                }
            }

            return res.status(201).send({ message: 'DAO updated successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                // If DB write fails, remove the cache entry
                await redis.del(`dao:${req.body.daoProfile.dao_id}`);
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating a dao', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    deleteDAO = async (req: Request, res: Response) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/dao/delete/${daoId}`);

            // Invalidate all keys containing this daoId after successful deletion
            const keys = await redis.keys(`*${daoId}*`);
            if (keys && keys.length > 0) {
                keys.forEach(async (key) => {
                    await redis.del(key);
                });
            }

            return res.status(200).send({
                message: 'DAO deleted successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while deleting a dao', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getMembersByAccess = async (req: Request, res: Response) => {
        try {
            const daoId = req.params.daoId;
            const access = req.params.access;
            const key = `members:${daoId}:${access}`;

            // Try to get the members from Redis
            const cachedMembers = await redis.get(key);
            let members = cachedMembers ? JSON.parse(cachedMembers) : null;

            if (!members) {
                // If the members are not available in Redis, fetch them from the database
                const result = await axios.get(`${process.env.SERVICE_DAO}/dao/members/${daoId}/${access}`);
                members = result.data;

                // Store the result in Redis for future requests
                await redis.setex(key, TTL, JSON.stringify(members));
            }

            return res.status(200).send({
                message: 'DAO admins fetched successfully',
                data: members,
            });
        } catch (err: any) {
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del(`members:${req.params.daoId}:${req.params.access}`);
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching dao admins', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    addSnapshot = async (req: Request, res: Response) => {
        const dao_id = req.body.daoId;
        const snapshot = req.body.snapshot ? req.body.snapshot : null;
        try {
            const result = await axios.post(`${process.env.SERVICE_DAO}/dao/update/snapshot`, {
                dao_id,
                snapshot: snapshot,
            });

            // Update snapshot in cache
            await redis.setex(`snapshot:${dao_id}`, TTL, JSON.stringify(snapshot));

            return res.status(201).send({
                message: 'Snapshot added successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                // Delete snapshot from cache
                await redis.del(`snapshot:${dao_id}`);
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while adding a snapshot', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getLatestDAOForMember = async (req: Request, res: Response) => {
        try {
            const memberId = req.params.memberId;
            const key = `dao:${memberId}`;

            // Try to get the dao_id from Redis
            const cachedDaoId = await redis.get(key);

            if (cachedDaoId) {
                return res.status(200).send({
                    message: 'DAO fetched successfully',
                    data: cachedDaoId,
                });
            }

            const result = await axios.get(`${process.env.SERVICE_DAO}/dao/bymemberid/${memberId}`);
            const daos: MemberDAOView[] = result.data.dao;

            if (daos && daos.length > 0) {
                const dao_id = daos.find((dao) => dao.onboarding === false)?.dao_id;

                // Store the dao_id in Redis
                if (dao_id) {
                    await redis.setex(key, TTL, dao_id);
                }

                return res.status(200).send({
                    message: 'DAO fetched successfully',
                    data: dao_id,
                });
            }
            return res.status(200).send({
                message: 'DAO fetched successfully',
                data: null,
            });
        } catch (err: any) {
            // If DB read fails, remove the cache entry
            await redis.del(`dao:${req.params.memberId}`);
            if (err.response) {
                return res.status(200).send({
                    message: 'DAO not fetched successfully',
                    data: null,
                });
            } else {
                return res.status(200).send({
                    message: 'DAO not fetched successfully',
                    data: null,
                });
            }
        }
    };

    updateOnBoardingForDAO = async (req: Request, res: Response) => {
        try {
            const dao_id = req.body.daoId;
            const onboarding = req.body.onboarding;
            const member_id = req.body.member_id;
            const memberOnboarded = req.body.memberOnboarded;
            const key = `onboarding:${dao_id}`;
            let adminOnboardingComplete: any;

            // if (!memberOnboarded) {
            //     try {
            //         adminOnboardingComplete = await completeOnboarding({
            //             member_id,
            //             admin: true,
            //             contributor: false,
            //             invite_code: '',
            //         });
            //     } catch (err) {
            //         return res
            //             .status(500)
            //             .send({ message: 'Error completing admin onboarding', error: JSON.stringify(err) });
            //     }
            // }

            const result = await axios.post(`${process.env.SERVICE_DAO}/dao/update/onboarding`, {
                dao_id,
                onboarding,
            });
            // When DAO onboarding is updated, invalidate the related cache
            await redis.del(key);

            const dao = await getDAOInfo(dao_id);

            if (onboarding === true && result.status === 200) {
                const project: Project = {
                    link_id: dao_id,
                    type: ProjectEnums.LinkType.DAO,
                    project_type: ProjectEnums.ProjectType.INTERNAL,
                    title: `${dao.name} Task Board`,
                    description: 'DAO Internal project Board',
                    visibility: ProjectEnums.Visibility.PUBLIC,
                    created_by: member_id,
                    completed: false,
                    pinned: true,
                };

                const projectResult = await axios.post(`${process.env.SERVICE_PROJECT}/project/create`, {
                    project,
                });

                // const access: DAOAccess = {
                //     id: '',
                //     dao_id: dao_id,
                //     access: AccessType.MANAGE_DAO,
                //     members: [member_id],
                //     roles: [],
                // };

                // const accessResult = await axios.post(`${process.env.SERVICE_DAO}/access/create`, {
                //     access,
                // });

                // const daoRoles = await axios.get(`${process.env.SERVICE_DAO}/role/list/${dao_id}`);
                // let roles: string[] = [];

                // daoRoles.data.roles.forEach((role: DAORole) => {
                //     roles.push(role.role_id);
                // });

                // const viewAccess: DAOAccess = {
                //     id: '',
                //     dao_id: dao_id,
                //     access: AccessType.VIEW,
                //     members: [member_id],
                //     roles: roles,
                // };

                // const viewAccessResult = await axios.post(`${process.env.SERVICE_DAO}/access/create`, {
                //     access: viewAccess,
                // });

                const daoDashboard: Dashboard = {
                    dao_id: dao_id,
                    dashboard_name: 'DAO Dashboard',
                    description: 'DAO Default Dashboard',
                    default: true,
                    visibility: 'public',
                };

                const dashboardResult = await axios.post(`${process.env.SERVICE_DASHBOARD}/dashboard/create`, {
                    dashboard: daoDashboard,
                });

                const addAdminData = await axios.post(`${process.env.SERVICE_ACTIVITY}/admins/dao/add`, {
                    admin: {
                        member_id,
                        dao_id,
                        type_of_member: memberOnboarded ? 'contributor' : 'admin',
                    },
                });

                // const deleteOnboarding = await axios.delete(
                //     `${process.env.SERVICE_ACTIVITY}/onboarding/delete/${dao_id}`
                // );

                return res.status(201).send({
                    message: 'Dao And Member Onboarding Complete',
                    data: result.data,
                    adminOnboarding: adminOnboardingComplete,
                });
            } else {
                return res.status(400).send({
                    message: 'Onboarding Failed',
                    data: null,
                });
            }
        } catch (err: any) {
            if (err.response) {
                // If DB update fails, remove the cache entry
                await redis.del(`onboarding:${req.body.daoId}`);
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating onboarding', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updatePFPForDAO = async (req: Request, res: Response) => {
        try {
            const dao_id = req.body.daoId;
            const nftProfileLink = req.body.nftProfileLink;
            const typeOfProfilePicture: string = req.body.typeOfProfilePicture;
            let profilePicture;
            if (req.files) {
                profilePicture = req.files.file;
            }

            let profilePictureUrl: string = '';
            if (parseInt(typeOfProfilePicture) === MembersEnums.ProfilePicture.Photo && profilePicture) {
                const result = await upload(profilePicture);
                profilePictureUrl = result!;
            } else {
                profilePictureUrl = nftProfileLink;
            }

            const result = await axios.post(`${process.env.SERVICE_DAO}/dao/update/profile_picture`, {
                dao_id,
                profile_picture: profilePictureUrl,
            });

            // Cache the profilePictureUrl in Redis with appropriate TTL
            await redis.setex(`profilePicture:${dao_id}`, TTL, profilePictureUrl);

            return res.status(200).send({
                message: 'Profile Picture updated successfully for DAO',
                data: result.data,
                profilePicture: profilePictureUrl,
            });
        } catch (err: any) {
            if (err.response) {
                // If DB update fails, remove the cache entry
                await redis.del(`profilePicture:${req.body.daoId}`);
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating profile picture', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateTagsForDAO = async (req: Request, res: Response) => {
        try {
            const dao_id = req.body.daoId;
            const tags = req.body.tags;

            const result = await axios.post(`${process.env.SERVICE_DAO}/dao/update/tags`, {
                dao_id,
                tags,
            });

            // Store the updated tags in Redis
            await redis.setex(`dao_tags:${dao_id}`, TTL, JSON.stringify(tags));

            return res.status(201).send({
                message: 'Tags updated successfully for DAO',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                // If DB write fails, remove the cache entry
                await redis.del(`dao_tags:${req.body.daoId}`);
                return res.status(err.response.status).send({
                    message: 'Something went wrong while updating Tags',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    listTags = async (req: Request, res: Response) => {
        try {
            const key = `tags`;

            // Try to get the tags from Redis
            const cachedTags = await redis.get(key);
            let tags = cachedTags ? JSON.parse(cachedTags) : null;

            if (!tags) {
                const result = await axios.get(`${process.env.SERVICE_DAO}/tag/list`);

                // Store the result in Redis for future requests
                await redis.setex(key, TTL, JSON.stringify(result.data));

                tags = result.data;
            }

            return res.status(200).send({
                message: 'DAO Tags fetched successfully',
                data: tags,
            });
        } catch (err: any) {
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del('tags');
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching DAO tags', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    claimSubdomainForDAO = async (req: Request, res: Response) => {
        try {
            const dao_id = req.body.daoId;
            const subdomain = req.body.subdomain;
            const provider_address = req.body.providerAddress;

            const result = await axios.post(`${process.env.SERVICE_DAO}/dao/claimsubdomain`, {
                dao_id,
                subdomain,

                provider_address,
            });

            // If subdomain is claimed successfully, clear the DAOs in cache of the corresponding member
            if (result.status === 200) {
                // Invalidate the cache using the prefix "project:" so that list of projects per memberId is refreshed
                const keys = await redis.keys(`project:${dao_id}*`);
                keys.forEach(async (key) => {
                    await redis.del(key);
                });
            }

            return res.status(201).send({
                message: 'Subdomain successfully requested for DAO',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while requesting subdomain', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    checkSubdomainForDAO = async (req: Request, res: Response) => {
        try {
            const subdomain = req.params.subdomain;
            const key = `subdomain:${subdomain}`;

            // Try to get subdomain checking result from Redis
            const cachedResult = await redis.get(key);

            if (cachedResult) {
                return res.status(201).send({
                    message: 'Subdomain successfully checked for DAO',
                    data: JSON.parse(cachedResult),
                });
            }

            const result = await axios.get(`${process.env.SERVICE_DAO}/dao/checksubdomain/${subdomain}`);

            // Store the result in Redis for future requests
            await redis.setex(key, TTL, JSON.stringify(result.data));

            return res.status(201).send({
                message: 'Subdomain successfully checked for DAO',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del(`subdomain:${req.params.subdomain}`);
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while checking subdomain', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getBulkDaoForDiscovery = async (req: Request, res: Response) => {
        try {
            const dao_ids: string[] = req.body.daoIds;
            const member_id: string = req.body.memberId;

            const key = `bulkDAO:${member_id}:${JSON.stringify(dao_ids)}`;

            // Try to get DAO Info from Redis
            const cachedResult = await redis.get(key);

            if (cachedResult) {
                return res.status(201).send({
                    message: 'Dao Info successfully fetched',
                    data: JSON.parse(cachedResult),
                });
            }

            const result = await axios.post(`${process.env.SERVICE_DAO}/dao/getbulkdaofordiscovery`, {
                dao_ids,
                member_id,
            });

            // Store the result in Redis for future requests
            await redis.setex(key, TTL, JSON.stringify(result.data));

            return res.status(201).send({
                message: 'Dao Info successfully fetched',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del(`bulkDAO:${req.body.memberId}:${JSON.stringify(req.body.daoIds)}`);
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching daos', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    linkdiscordbotForDAO = async (req: Request, res: Response) => {
        try {
            const dao_id: string = req.params.dao_id;
            const guild_id: string = req.params.guild_id;
            const key = `discordbot:${dao_id}:${guild_id}`;

            // Try to get the data from Redis
            const cachedData = await redis.get(key);
            let data = cachedData ? JSON.parse(cachedData) : null;

            if (!data) {
                const result = await axios.post(`${process.env.SAMUDAI_BOT}/linkdiscord/dao/${dao_id}/${guild_id}`);
                data = result.data;

                // Store the data in Redis for future requests
                await redis.setex(key, TTL, JSON.stringify(data));
            }

            return res.status(201).send({
                message: 'Dao Info successfully fetched',
                data: data,
            });
        } catch (err: any) {
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del(`discordbot:${req.params.dao_id}:${req.params.guild_id}`);
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching daos', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    fetchSubdomainByDAOId = async (req: Request, res: Response) => {
        try {
            const dao_id = req.params.daoId;
            const key = `subdomain:${dao_id}`;

            // Try to fetch the subdomain from Redis
            const cachedData = await redis.get(key);
            let data = cachedData ? JSON.parse(cachedData) : null;

            if (!data) {
                const result = await axios.get(`${process.env.SERVICE_DAO}/dao/fetchsubdomainfordao/${dao_id}`);
                data = result.data;

                // Store the subdomain in Redis for future requests
                await redis.setex(key, TTL, JSON.stringify(data));
            }

            return res.status(201).send({
                message: 'Subdomain successfully fetched for DAO',
                data: data,
            });
        } catch (err: any) {
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del(`subdomain:${req.params.daoId}`);
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching subdomain', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
