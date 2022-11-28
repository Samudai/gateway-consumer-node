import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { AddSuccess, FetchSuccess } from '../../helper/SuccessHandler';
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
            next(new AddSuccess(result, 'DAO ANALYTICS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while adding analytics'));
        }
    };

    getAnalyticsForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/analytics/${daoId}`);
            next(new FetchSuccess(result, 'DAO ANALYTICS'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching analytics'));
        }
    };
}
