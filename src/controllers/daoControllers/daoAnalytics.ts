import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { AddSuccess, FetchSuccess } from '../../lib/helper/Responsehandler';
import { Analytics } from './utils/types';

export class DAOAnalyticsController {
    addAnalytics = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const analytics: Analytics = req.body.analytics;
            analytics.visitor_ip = req.socket.remoteAddress as string;

            // console.log('analytics', analytics);

            const result = await axios.post(`${process.env.SERVICE_DAO}/analytics/add`, {
                dao_id: analytics.dao_id,
                visitor_ip: analytics.visitor_ip,
                member_id: analytics.member_id,
            });
            return new AddSuccess(res, 'DAO Analytics', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while adding analytics'));
        }
    };

    getAnalyticsForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/analytics/${daoId}`);
            return new FetchSuccess(res, 'DAO Analytics', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching analytics'));
        }
    };
}
