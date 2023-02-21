import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { AddSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { getMemberByWallet } from '../../lib/memberUtils';
import { FetchMemberType } from '../memberController/utils/enums';
import { MemberReward } from '../memberController/utils/types';
import { IMember, Payment } from './utils/types';

export class PaymentController {
    addPayment = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const payment: Payment = req.body.payment;
            let reward: MemberReward = req.body.reward ? req.body.reward : null;

            const response = await axios.post(`${process.env.SERVICE_WEB3}/web3/payment/add`, {
                payment,
            });

            if (response.status === 201) {
                const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/fetch`, {
                    type: FetchMemberType.MEMBER_ID,
                    member_id: payment.created_by,
                });
                const approver: IMember = {
                    member_id: result.data.member.member_id,
                    username: result.data.member.username,
                };
                payment.approver = approver;

                if (reward) {
                    const memberResult = await getMemberByWallet(reward.member_id);
                    if (memberResult) {
                        reward.member_id = memberResult.member_id;
                        const rewardResponse = await axios.post(`${process.env.SERVICE_MEMBER}/reward/create`, {
                            reward_earned: reward,
                        });
                    }
                }
            }
            return new AddSuccess(res, 'Payment', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Payment could not be added!'));
        }
    };

    getPlatformPaymentsForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const response = await axios.get(`${process.env.SERVICE_WEB3}/web3/payment/get/${daoId}`);

            return new FetchSuccess(res, 'Payments for DAO', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Payment could not be retrieved!'));
        }
    };

    getPlatformPaymentsForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const response = await axios.get(`${process.env.SERVICE_WEB3}/web3/payment/get/member/${memberId}`);
            return new FetchSuccess(res, 'Payments for Member', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Payment could not be retrieved!'));
        }
    };

    getPaymentForTask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const taskId = req.params.taskId;
            const response = await axios.get(`${process.env.SERVICE_WEB3}/web3/payment/get/task/${taskId}`);
            return new FetchSuccess(res, 'Payment for task', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Payment could not be retrieved!'));
        }
    };

    getPayment = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const paymentId = req.params.paymentId;
            const response = await axios.get(`${process.env.SERVICE_WEB3}/web3/payment/get/payment/${paymentId}`);
            return new FetchSuccess(res, 'Payment', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Payment could not be retrieved!'));
        }
    };

    updateStatus = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { paymentId, completedAt, updatedBy, status } = req.body;
            const response = await axios.post(`${process.env.SERVICE_WEB3}/web3/payment/update/status`, {
                paymentId: paymentId,
                completed_at: completedAt,
                updated_by: updatedBy,
                status,
            });
            return new UpdateSuccess(res, 'Payment', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Payment could not be Updated!'));
        }
    };
}
