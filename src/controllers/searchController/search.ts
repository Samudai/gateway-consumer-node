import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { FetchSuccess } from '../../lib/helper/Responsehandler';
import { DAO } from '../daoControllers/utils/types';
import { MemberResponse } from '../memberController/utils/types';
import { UniversalSearchResponse } from './utils/types';

export class SearchController {
    /**
     * GET /api/search/member/{query}
     * @summary memberSearch
     * @tags search
     * @security BasicAuth
     * @param {string} query.path.required - Enter a query
     * @param {string} skills.query - Enter a skills query
     * @param {string} page.query - Enter a page query
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    memberSearch = async (req: Request, res: Response, next: NextFunction) => {
        try {
            let query = decodeURIComponent(req.params.query as string);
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
            return new FetchSuccess(res, 'MEMBER Searched /', memberSearchResult);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while searching'));
        }
    };

    /**
     * GET /api/search/dao/{query}
     * @summary daoSearch
     * @tags search
     * @security BasicAuth
     * @param {string} query.path.required - Enter a query
     * @param {string} page.query - Enter a page query
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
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
            return new FetchSuccess(res, 'DAO Searched /', daoSearchResult.data.daos);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while searching'));
        }
    };

    /**
     * GET /api/search/daomember/{daoId}
     * @summary daoMemberSearch
     * @tags search
     * @security BasicAuth
     * @param {string} daoId.path.required - Enter a daoId
     * @param {string} query.query.required - Enter a "query" query
     * @param {string} page.query.required - Enter a page query
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    daoMemberSearch = async (req: Request, res: Response, next: NextFunction) => {
        try {
            //Get the DAO ID from the request
            const daoId = decodeURIComponent(req.params.daoId as string);
            const query = decodeURIComponent(req.query.query as string);
            console.log(daoId, query);
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 10;
            const offset = (parseInt(page) - 1) * limit;

            //Get the uuids for the users in the DAO

            const daoMembersResult = await axios.get(`${process.env.SERVICE_DAO}/member/listuuid/${daoId}`);

            const daoMembers = daoMembersResult.data;

            const daoMemberSearchResult = await axios.post(`${process.env.SERVICE_MEMBER}/member/search`, {
                query: query ? query : '',
                skills: [],
                team: daoMembers,
                limit: limit,
                offset: offset,
            });
            return new FetchSuccess(res, 'DAO MEMBER Searched /', daoMemberSearchResult);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while searching'));
        }
    };

    /**
     * GET /api/search/project/{query}
     * @summary projectSearch
     * @tags search
     * @security BasicAuth
     * @param {string} query.path.required - Enter a query
     * @param {string} daoId.query - Enter a "daoId" query
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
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
                return new FetchSuccess(res, 'PROJECT Searched /', projectSearchResult.data.projects);
            } else {
                const projectSearchResult = await axios.post(`${process.env.SERVICE_PROJECT}/project/search`, {
                    query: query,
                });
                return new FetchSuccess(res, 'PROJECT Searched /', projectSearchResult.data.projects);
            }
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while searching'));
        }
    };

    /**
     * GET /api/search/universal/{query}
     * @summary universalSearch
     * @tags search
     * @security BasicAuth
     * @param {string} query.path.required - Enter a query
     * @param {string} page.query - Enter a "page" query
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    universalSearch = async (req: Request, res: Response, next: NextFunction) => {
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
            return new FetchSuccess(res, 'Universal Search', universalSearchResponse);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while searching'));
        }
    };
}
