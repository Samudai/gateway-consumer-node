import axios from 'axios';
import { Request, Response } from 'express';
import { MemberFilter } from './utils/types';

export class MemberDiscoveryController {
    discoverCaptain = async (req: Request, res: Response) => {
        try {
            const filter: MemberFilter = req.body.filter;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/discovercaptain`, {
                filter: filter,
            });
            return res.status(200).send({
                message: 'Captain discovered successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while discovering a captain', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    discoverMember = async (req: Request, res: Response) => {
        try {
            const filter: MemberFilter = req.body.filter;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/discovermember`, {
                filter: filter,
            });
            return res.status(200).send({
                message: 'Member discovered successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while discovering a member', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
