import axios from 'axios';
import { Request, Response } from 'express';
import { DAOEvent, DiscoverDAOResponse, DiscoverMemberResponse, MemberEvent } from './utils/types';

export class DiscoveryController {
    discoverDao = async (req: Request, res: Response) => {
        try {
            // todo: optimize this
            const query: string = req.query.query?.toString() ? req.query.query.toString() : '';
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 50;
            const offset = (parseInt(page) - 1) * limit;
            let daoSearchResult;
            if (query === '') {
                daoSearchResult = await axios.post(`${process.env.SERVICE_DAO}/dao/search`, {
                    query: query,
                    limit: limit,
                    offset: offset,
                });
            } else {
                daoSearchResult = await axios.post(`${process.env.SERVICE_DAO}/dao/search`, {
                    query: query,
                    limit: limit,
                    offset: offset,
                });
            }

            const discovery = await axios.post(`${process.env.SERVICE_DISCOVERY}/discovery/dao`, {});
            let discoveryList: DiscoverDAOResponse[] = [];
            if (daoSearchResult.data.daos) {
                daoSearchResult.data?.daos.forEach((dao: any) => {
                    const discoveryDao = discovery.data?.find((d: DiscoverDAOResponse) => d.dao_id === dao.dao_id);
                    discoveryList.push({
                        dao_id: dao.dao_id,
                        name: dao.name,
                        profile_picture: dao.profile_picture,
                        projects_ongoing: discoveryDao?.projects_ongoing ? discoveryDao.projects_ongoing : 0,
                        projects_completed: discoveryDao?.projects_completed ? discoveryDao.projects_completed : 0,
                    });
                });
            }

            res.status(200).send({ message: 'Discovery fetched Successfully', data: discoveryList });
        } catch (err: any) {
            console.log(err);
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Could not fetch discovery', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    discoverMember = async (req: Request, res: Response) => {
        try {
            // todo: optimize this
            const query: string = req.query.query?.toString() ? req.query.query.toString() : '';
            let querySkills: string = req.query.skills as string;
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 50;
            const offset = (parseInt(page) - 1) * limit;
            const skills = querySkills ? querySkills.split(',') : [];
            const memberSearchResult = await axios.post(`${process.env.SERVICE_MEMBER}/member/search`, {
                query,
                skills: skills,
                team: [],
                limit,
                offset,
            });
            const discovery = await axios.post(`${process.env.SERVICE_DISCOVERY}/discovery/member`, {});
            let discoveryList: DiscoverMemberResponse[] = [];
            memberSearchResult.data?.forEach((member: any) => {
                const discoveryMember = discovery.data?.find(
                    (d: DiscoverMemberResponse) => d.member_id === member.member_id
                );
                discoveryList.push({
                    member_id: member.member_id,
                    name: member.name,
                    profile_picture: member.profile_picture,
                    username: member.username,
                    skills: member.skills,
                    tasks_ongoing: discoveryMember?.tasks_ongoing ? discoveryMember.tasks_ongoing : 0,
                    tasks_completed: discoveryMember?.tasks_completed ? discoveryMember.tasks_completed : 0,
                    badges_earned: discoveryMember?.badges_earned ? discoveryMember.badges_earned : 0,
                });
            });

            res.status(200).send({ message: 'Discovery fetched Successfully', data: discoveryList });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Could not fetch discovery', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    createDaoEvent = async (req: Request, res: Response) => {
        try {
            const event: DAOEvent = req.body.event;
            const result = await axios.post(`${process.env.SERVICE_DISCOVERY}/events/dao/create`, {
                event: event,
            });
            res.status(200).send({ message: 'Discovery event created Successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Could not create discovery event', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    createMemberEvent = async (req: Request, res: Response) => {
        try {
            const event: MemberEvent = req.body.event;
            const result = await axios.post(`${process.env.SERVICE_DISCOVERY}/events/member/create`, {
                event: event,
            });
            res.status(200).send({ message: 'Discovery event created Successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Could not create discovery event', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
