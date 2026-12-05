import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess } from '../../lib/helper/Responsehandler';
import { mapMemberToUsername } from '../../lib/memberUtils';
import { Activity } from '../activityController/utils/types';
import { Member } from '../memberController/utils/types';
import { DAOMember, DAORole, MemberDAOView, TeamMember, TeamMemberResponse } from './utils/types';

export class DAOMemberController {
    /**
     * POST /api/dao/member/create
     * @summary createDAOMember
     * @tags access
     * @security BasicAuth
     * @param {DAOMember} request.body.required - DAOMember type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createDAOMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member: DAOMember = req.body.member;
            const result = await axios.post(`${process.env.SERVICE_DAO}/member/create`, {
                member: member,
            });
            return new CreateSuccess(res, 'DAO MEMBER', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a dao member'));
        }
    };

    /**
     * GET /api/dao/member/list/{daoId}
     * @summary getDAOMember
     * @tags dao
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @param {string} query.query.required  - Enter a query
     * @param {string} page.query.required  - Enter a page
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getDAOMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const query = req.query.query;
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 50;
            const offset = (parseInt(page) - 1) * limit;
            const result = await axios.post(`${process.env.SERVICE_DAO}/member/list/${daoId}`, {
                offset: offset,
            });

            const memerIds = result.data.members.map((member: MemberDAOView) => member.member_id);
            // todo - optimise with member cache
            const memberList = await axios.post(`${process.env.SERVICE_MEMBER}/member/getbulkbyid`, {
                member_ids: memerIds,
                query: query,
            });

            const teamTaskCount = await axios.get(`${process.env.SERVICE_PROJECT}/task/team/assigned/${daoId}`);

            const team: TeamMember[] = memberList.data.members.map((member: Member) => {
                const daoStats = result.data.members.find((m: MemberDAOView) => m.member_id === member.member_id);
                if (daoStats) {
                    const taskCount = teamTaskCount.data?.find((t: any) => t.member_id === member.member_id);
                    return {
                        member_id: member.member_id,
                        dao_id: daoStats.dao_id,
                        name: member?.name,
                        username: member?.username,
                        profile_picture: member?.profile_picture,
                        roles: daoStats.roles,
                        access: daoStats.access,
                        task_count: taskCount ? taskCount.value : 0,
                        member_joined: daoStats.member_joined,
                    };
                }
            });

            return new FetchSuccess(res, 'DAO MEMBER', team.slice(0, limit));
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a dao member'));
        }
    };

    /**
     * DELETE /api/dao/member/delete/{daoId}/{memberId}
     * @summary deleteDAOMember
     * @tags dao
     * @security BasicAuth
     * @param {string} daoId.path - Enter an daoId
     * @param {string} memberId.path - Enter an memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteDAOMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const memberId = req.params.memberId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/member/delete/${daoId}/${memberId}`);

            return new DeleteSuccess(res, 'DAO MEMBER', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a dao member'));
        }
    };

    /**
     * POST /api/dao/member/createbulk
     * @summary createBulkDAOMember
     * @tags dao
     * @security BasicAuth
     * @param {array<string>} request.body.required - members Array
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createBulkDAOMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            // const memberTemp = {
            //   [dao_id, member_id, dsicord_user_id]
            // }
            const members = req.body.members;
            const result = await axios.post(`${process.env.SERVICE_DAO}/member/createbulk`, {
                members: members,
            });
            return new CreateSuccess(res, 'DAO MEMBER', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a dao member'));
        }
    };

    /**
     * GET /api/dao/member/getalluuid/{daoId}
     * @summary listmemberforDAOUUID
     * @tags dao
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    listmemberforDAOUUID = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/member/listuuid/${daoId}`);
            return new FetchSuccess(res, 'DAO Member', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a dao member'));
        }
    };

    /**
     * GET /api/dao/member/team/{daoId}/{memberId}
     * @summary getTeamMemberInfo
     * @tags dao
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getTeamMemberInfo = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const memberId = req.params.memberId;

            const memberInfo = await mapMemberToUsername(memberId);

            const rolesResult = await axios.get(`${process.env.SERVICE_DAO}/role/listbymemberid/${daoId}/${memberId}`);
            let roleIds = rolesResult.data.roles.map((role: DAORole) => role.role_id);

            const memberProjectsResult = await axios.post(`${process.env.SERVICE_PROJECT}/project/bymember`, {
                member_id: memberId,
                daos: [
                    {
                        dao_id: daoId,
                        roles: roleIds,
                    },
                ],
            });

            const activityResult = await axios.get(
                `${process.env.SERVICE_ACTIVITY}/activity/member/${daoId}/${memberId}`
            );

            const activity: Activity = activityResult.data.data;

            if (memberInfo) {
                let teamMemberResponse: TeamMemberResponse = {
                    member: {
                        member_id: memberInfo.member_id,
                        username: memberInfo.username,
                        profile_picture: memberInfo.profile_picture,
                        name: memberInfo.name,
                    },
                    projects: memberProjectsResult.data.projects,
                    last_activity: activity,
                    role: rolesResult.data.roles,
                    skills: memberInfo.skills,
                };
                return new FetchSuccess(res, 'TEAM MEMBER', teamMemberResponse);
            } else {
                let teamMemberResponse: TeamMemberResponse = {
                    member: {
                        member_id: memberId,
                        username: 'Unknown',
                        profile_picture: '',
                        name: 'Unknown',
                    },
                    projects: memberProjectsResult.data.projects,
                    last_activity: activity,
                    role: rolesResult.data.roles,
                    skills: [],
                };
                return new FetchSuccess(res, 'TEAM MEMBER', teamMemberResponse);
            }
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a dao member'));
        }
    };
}
