import axios from 'axios';
import { Request, Response } from 'express';
import { DAO } from '../daoControllers/utils/types';
import { MemberResponse } from '../memberController/utils/types';
import { UniversalSearchResponse } from './utils/types';

export class SearchController {
    memberSearch = async (req: Request, res: Response) => {
        try {
            let query = decodeURIComponent(req.query.query as string);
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

            res.status(200).send({ message: 'Member search successful', data: memberSearchResult.data });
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

    daoSearch = async (req: Request, res: Response) => {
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

            res.status(200).send({ message: 'DAO search successful', data: daoSearchResult.data.daos });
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

    daoMemberSearch = async (req: Request, res: Response) => {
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

            res.status(200).send({ message: 'DAO Member search successful', data: daoMemberSearchResult.data });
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

    projectSearch = async (req: Request, res: Response) => {
        try {
            const query = decodeURIComponent(req.params.query);
            console.log(query);
            const dao_id = (req.query.daoId as string) ? (req.query.daoId as string) : null;

            if (dao_id) {
                const projectSearchResult = await axios.post(`${process.env.SERVICE_PROJECT}/project/search`, {
                    query: query,
                    dao_id: dao_id,
                });
                return res
                    .status(200)
                    .send({ message: 'Project search successful', data: projectSearchResult.data.projects });
            } else {
                const projectSearchResult = await axios.post(`${process.env.SERVICE_PROJECT}/project/search`, {
                    query: query,
                });
                return res
                    .status(200)
                    .send({ message: 'Project search successful', data: projectSearchResult.data.projects });
            }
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
