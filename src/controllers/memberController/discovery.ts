import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { UniversalSuccess } from '../../helper/SuccessHandler';
import { MemberFilter } from './utils/types';

export class MemberDiscoveryController {
    discoverCaptain = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const filter: MemberFilter = req.body.filter;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/discovercaptain`, {
                filter: filter,
            });
            next(new UniversalSuccess(result.data, 'CAPTAIN Discovered'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while discovering a captain'));
        }
    };

    discoverMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const filter: MemberFilter = req.body.filter;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/discovermember`, {
                filter: filter,
            });
            next(new UniversalSuccess(result.data, 'MEMBER Discovered'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while discovering a member'));
        }
    };
}
