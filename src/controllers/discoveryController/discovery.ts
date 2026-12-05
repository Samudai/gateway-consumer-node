import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, FetchSuccess } from '../../lib/helper/Responsehandler';
import { DAOEvent, DiscoverDAOResponse, DiscoverMemberResponse, MemberEvent } from './utils/types';

export class DiscoveryController {
    /**
     * GET /api/discovery/dao
     * @summary discoverDAO
     * @tags discovery
     * @security BasicAuth
     * @param {string} query.query.required  - Enter a query
     * @param {string} page.query.required  - Enter a page no.
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    discoverDAO = async (req: Request, res: Response, next: NextFunction) => {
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
            return new FetchSuccess(res, 'Discovery DAO', discoveryList);
        } catch (err: any) {
            return next(new ErrorException(err, 'Could not fetch discovery'));
        }
    };

    /**
     * GET /api/discovery/member
     * @summary discoverMember
     * @tags discovery
     * @security BasicAuth
     * @param {string} query.query.required  - Enter a query
     * @param {string} page.query.required  - Enter a page no.
     * @param {string} skills.query.required  - Enter skills
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    discoverMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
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

            return new FetchSuccess(res, 'Discovery Member', discoveryList);
        } catch (err: any) {
            return next(new ErrorException(err, 'Could not fetch discovery'));
        }
    };

    /**
     * POST /api/discovery/dao/event/create
     * @summary createDAOEvent
     * @tags discovery
     * @security BasicAuth
     * @param {DAOEvent} request.body.required - DAOEvent type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createDAOEvent = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const event: DAOEvent = req.body.event;
            const result = await axios.post(`${process.env.SERVICE_DISCOVERY}/events/dao/create`, {
                event: event,
            });
            return new CreateSuccess(res, 'Discovery DAO Event', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Could not create discovery event'));
        }
    };

    /**
     * POST /api/discovery/member/event/create
     * @summary createMemberEvent
     * @tags discovery
     * @security BasicAuth
     * @param {MemberEvent} request.body.required - MemberEvent type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createMemberEvent = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const event: MemberEvent = req.body.event;
            const result = await axios.post(`${process.env.SERVICE_DISCOVERY}/events/member/create`, {
                event: event,
            });
            return new CreateSuccess(res, 'Discovery Member Event', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Could not create discovery event'));
        }
    };
}
