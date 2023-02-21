import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { UniversalSuccess } from '../../lib/helper/Responsehandler';
import { MemberFilter } from './utils/types';

export class MemberDiscoveryController {
    discoverCaptain = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const filter: MemberFilter = req.body.filter;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/discovercaptain`, {
                filter: filter,
            });
            return new UniversalSuccess(res, 'CAPTAIN Discovered', result.data);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while discovering a captain'));
        }
    };

    discoverMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const filter: MemberFilter = req.body.filter;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/discovermember`, {
                filter: filter,
            });
            return new UniversalSuccess(res, 'MEMBER Discovered', result.data);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while discovering a member'));
        }
    };
}
