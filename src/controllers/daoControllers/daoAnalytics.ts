import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { AddSuccess, FetchSuccess } from '../../lib/helper/Responsehandler';
import { Analytics } from './utils/types';

export class DAOAnalyticsController {
    /**
     * POST /api/dao/analytics/dao/add
     * @summary addAnalytics
     * @tags dao
     * @security BasicAuth
     * @param {Analytics} request.body.required - Analytics type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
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

    /**
     * GET /api/dao/analytics/dao/{daoId}
     * @summary getAnalyticsForDAO
     * @tags dao
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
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
