import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { FetchSuccess, UniversalSuccess } from '../../lib/helper/Responsehandler';
import { MemberReward } from './utils/types';

export class MemberRewardController {
    /**
     * POST /api/member/reward/create
     * @summary createReward
     * @tags member
     * @security BasicAuth
     * @param {MemberReward} request.body.required - MemberReward type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createReward = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const reward: MemberReward = req.body.reward;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/reward/create`, {
                reward_earned: reward,
            });
            return new UniversalSuccess(res, 'Captain discovered', result.data);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while discovering a captain'));
        }
    };

    /**
     * GET /api/member/reward/get/{memberId}
     * @summary getRewardsForMember
     * @tags member
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @param {string} dao_id.query - Enter a dao_id query
     * @param {string} type.query - Enter a type query
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getRewardsForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id = req.params.memberId;
            const dao_id = req.query.dao_id ? req.query.dao_id : undefined;
            const type = req.query.type ? req.query.type : undefined;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/reward/formember`, {
                member_id,
            });
            return new FetchSuccess(res, 'Rewards', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching rewards'));
        }
    };
}
