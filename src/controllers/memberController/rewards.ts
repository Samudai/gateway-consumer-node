import { Request, Response } from 'express';
import axios from 'axios';
import { MemberReward } from './utils/types';

export class MemberRewardController {
    createReward = async (req: Request, res: Response) => {
        try {
            const reward: MemberReward = req.body.reward;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/reward/create`, {
                reward_earned: reward,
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

    getRewardsForMember = async (req: Request, res: Response) => {
        try {
            const member_id = req.params.memberId;
            const dao_id = req.query.dao_id ? req.query.dao_id : undefined;
            const type = req.query.type ? req.query.type : undefined;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/reward/formember`, {
                member_id,
            });
            return res.status(200).send({
                message: 'Rewards fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching rewards', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
