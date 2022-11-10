import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { FetchSuccess } from '../../helper/SuccessHandler';
import { DAO } from '../daoControllers/utils/types';
import { MemberResponse } from '../memberController/utils/types';
import { UniversalSearchResponse } from './utils/types';

export class SearchController {
    memberSearch = async (req: Request, res: Response, next: NextFunction) => {
        try {
            let query = decodeURIComponent(req.params.query);
            let querySkills: string = req.query.skills as string;
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 10;
            const offset = (parseInt(page) - 1) * limit;
            const skills = querySkills ? querySkills.split(',') : [];
            const memberSearchResult = await axios.post(`${process.env.SERVICE_MEMBER}/member/search`, {
                query,
                skills: skills,
                team: [],
                limit,
                offset,
            });
            next(new FetchSuccess(memberSearchResult, 'MEMBER Searched /'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while searching'));
        }
    };

    daoSearch = async (req: Request, res: Response, next: NextFunction) => {
        try {
            let query = decodeURIComponent(req.params.query);
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 10;
            const offset = (parseInt(page) - 1) * limit;
            const daoSearchResult = await axios.post(`${process.env.SERVICE_DAO}/dao/search`, {
                query: query,
                limit: limit,
                offset: offset,
            });
            next(new FetchSuccess(daoSearchResult.data.daos, 'DAO Searched /'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while searching'));
        }
    };

    daoMemberSearch = async (req: Request, res: Response, next: NextFunction) => {
        try {
            //Get the DAO ID from the request
            const daoId = req.params.daoId;
            const query = decodeURIComponent(req.query.query as string);

            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 10;
            const offset = (parseInt(page) - 1) * limit;

            //Get the uuids for the users in the DAO

            const daoMembersResult = await axios.get(`${process.env.SERVICE_DAO}/member/listuuid/${daoId}`);

            const daoMembers = daoMembersResult.data;

            const daoMemberSearchResult = await axios.post(`${process.env.SERVICE_MEMBER}/member/search`, {
                query: query,
                skills: [],
                team: daoMembers,
                limit: limit,
                offset: offset,
            });
            next(new FetchSuccess(daoMemberSearchResult, 'DAO MEMBER Searched /'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while searching'));
        }
    };

    projectSearch = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const query = decodeURIComponent(req.params.query);
            //console.log(query);
            const dao_id = (req.query.daoId as string) ? (req.query.daoId as string) : null;

            if (dao_id) {
                const projectSearchResult = await axios.post(`${process.env.SERVICE_PROJECT}/project/search`, {
                    query: query,
                    dao_id: dao_id,
                });
                next(new FetchSuccess(projectSearchResult.data.projects, 'PROJECT Searched /'));
            } else {
                const projectSearchResult = await axios.post(`${process.env.SERVICE_PROJECT}/project/search`, {
                    query: query,
                });
                next(new FetchSuccess(projectSearchResult.data.projects, 'PROJECT Searched /'));
            }
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while searching'));
        }
    };

    universalSearch = async (req: Request, res: Response) => {
        try {
            const query = decodeURIComponent(req.params.query);
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 5;
            const offset = (parseInt(page) - 1) * limit;
            let universalSearchResponse: UniversalSearchResponse[] = [];

            const memberSearchResult = await axios.post(`${process.env.SERVICE_MEMBER}/member/search`, {
                query,
                skills: [],
                team: [],
                limit,
                offset,
            });

            if (memberSearchResult.data) {
                memberSearchResult.data.map((member: MemberResponse) => {
                    universalSearchResponse.push({
                        type: 'member',
                        name: member.name ? member.name : 'Unknown',
                        id: member.member_id,
                        profile_picture: member.profile_picture ? member.profile_picture : '',
                        username: member.username,
                    });
                });
            }

            const daoSearchResult = await axios.post(`${process.env.SERVICE_DAO}/dao/search`, {
                query: query,
                limit: limit,
                offset: offset,
            });

            if (daoSearchResult.data.daos) {
                daoSearchResult.data.daos.map((dao: DAO) => {
                    universalSearchResponse.push({
                        type: 'dao',
                        name: dao.name,
                        id: dao.dao_id,
                        profile_picture: dao.profile_picture ? dao.profile_picture : '',
                    });
                });
            }

            res.status(200).send({
                message: 'Universal search successful',
                data: universalSearchResponse,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while searching',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
