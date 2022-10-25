import axios from 'axios';
import { Request, Response } from 'express';
import { DiscoverDAOResponse, DiscoverMemberResponse } from './utils/types';

export class DiscoveryController {
    discoverDao = async (req: Request, res: Response) => {
        try {
            // todo: optimize this
            const daoSearchResult = await axios.post(`${process.env.SERVICE_DAO}/dao/search`, {});
            const discovery = await axios.post(`${process.env.SERVICE_DISCOVERY}/discovery/dao`, {});
            let discoveryList: DiscoverDAOResponse[] = [];
            daoSearchResult.data?.daos.forEach((dao: any) => {
                const discoveryDao = discovery.data?.find((d: DiscoverDAOResponse) => d.dao_id === dao.dao_id);
                discoveryList.push({
                    dao_id: dao.dao_id,
                    name: dao.name,
                    profile_picture: dao.profile_picture,
                    projects_ongoing: discoveryDao?.projects_ongoing ? discoveryDao.projects_ongoing : 0,
                    projects_completed: discoveryDao?.projects_completed ? discoveryDao.projects_completed : 0,
                })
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

    discoverMember = async (req: Request, res: Response) => {
        try {
            const memberSearchResult = await axios.post(`${process.env.SERVICE_MEMBER}/member/search`, {});
            console.log('memberSearchResult', memberSearchResult.data);
            const discovery = await axios.post(`${process.env.SERVICE_DISCOVERY}/discovery/member`, {});
            console.log('discovery', discovery.data);
            let discoveryList: DiscoverMemberResponse[] = [];
            memberSearchResult.data?.forEach((member: any) => {
                console.log('member', member);
                const discoveryMember = discovery.data?.find((d: DiscoverMemberResponse) => d.member_id === member.member_id);
                console.log('discoveryMember', discoveryMember);
                discoveryList.push({
                    member_id: member.member_id,
                    name: member.name,
                    profile_picture: member.profile_picture,
                    username: member.username,
                    tasks_ongoing: discoveryMember?.tasks_ongoing ? discoveryMember.tasks_ongoing : 0,
                    tasks_completed: discoveryMember?.tasks_completed ? discoveryMember.tasks_completed : 0,
                    badges_earned: discoveryMember?.badges_earned ? discoveryMember.badges_earned : 0,
                })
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
}
