import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess } from '../../helper/SuccessHandler';
import { mapMemberToUsername } from '../../lib/memberUtils';
import { Activity } from '../activityController/utils/types';
import { Member } from '../memberController/utils/types';
import { DAOMember, DAORole, MemberDAOView, TeamMember, TeamMemberResponse } from './utils/types';

export class DAOMemberController {
    createDaoMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member: DAOMember = req.body.member;
            const result = await axios.post(`${process.env.SERVICE_DAO}/member/create`, {
                member: member,
            });
            next(new CreateSuccess(result, 'DAO MEMBER'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a dao member'));
        }
    };

    getDaoMember = async (req: Request, res: Response, next: NextFunction) => {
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

            next(new FetchSuccess(team.slice(0, limit), 'DAO MEMBER'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a dao member'));
        }
    };

    deleteDaoMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const memberId = req.params.memberId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/member/delete/${daoId}/${memberId}`);

            next(new DeleteSuccess(result, 'DAO MEMBER'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting a dao member'));
        }
    };

    createBulkDaoMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            // const memberTemp = {
            //   [dao_id, member_id, dsicord_user_id]
            // }
            const members = req.body.members;
            const result = await axios.post(`${process.env.SERVICE_DAO}/member/createbulk`, {
                members: members,
            });
            next(new CreateSuccess(result, 'DAO MEMBER'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a dao member'));
        }
    };

    listmemberforDAOUUID = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/member/listuuid/${daoId}`);
            next(new FetchSuccess(result, 'DAO MEMBER'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a dao member'));
        }
    };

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
                next(new FetchSuccess(teamMemberResponse, 'TEAM MEMBER'));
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
                next(new FetchSuccess(teamMemberResponse, 'TEAM MEMBER'));
            }
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a dao member'));
        }
    };
}
