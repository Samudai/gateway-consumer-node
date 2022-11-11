import axios from 'axios';
import { Request, Response } from 'express';
import { getMemberByWallet } from '../../lib/memberUtils';
import { FetchMemberType } from '../memberController/utils/enums';
import { MemberReward } from '../memberController/utils/types';
import { IMember, Payment } from './utils/types';

export class PaymentController {
    addPayment = async (req: Request, res: Response) => {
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
            res.status(200).send({
                message: 'Payment added successfully',
                data: response.data.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Payment could not be added!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from payment',
                    error: JSON.stringify(err.request),
                });
            }
        }
    };

    getPlatformPaymentsForDAO = async (req: Request, res: Response) => {
        try {
            const daoId = req.params.daoId;
            const response = await axios.get(`${process.env.SERVICE_WEB3}/web3/payment/get/${daoId}`);
            res.status(200).send({
                message: 'Payments retrieved successfully',
                data: response.data.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Payments could not be retrieved!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from payment',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    getPlatformPaymentsForMemember = async (req: Request, res: Response) => {
        try {
            const memberId = req.params.memberId;
            const response = await axios.get(`${process.env.SERVICE_WEB3}/web3/payment/get/member/${memberId}`);
            res.status(200).send({
                message: 'Payments retrieved successfully',
                data: response.data.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Payments could not be retrieved!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from payment',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    getPaymentForTask = async (req: Request, res: Response) => {
        try {
            const taskId = req.params.taskId;
            const response = await axios.get(`${process.env.SERVICE_WEB3}/web3/payment/get/task/${taskId}`);
            res.status(200).send({
                message: 'Payments retrieved successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Payments could not be retrieved!',
                    error: err.response.data.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from payment',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    getPayment = async (req: Request, res: Response) => {
        try {
            const paymentId = req.params.paymentId;
            const response = await axios.get(`${process.env.SERVICE_WEB3}/web3/payment/get/payment/${paymentId}`);
            res.status(200).send({
                message: 'Payment retrieved successfully',
                data: response.data.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Payment could not be retrieved!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from payment',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    updateStatus = async (req: Request, res: Response) => {
        try {
            const { paymentId, completedAt, updatedBy, status } = req.body;
            const response = await axios.post(`${process.env.SERVICE_WEB3}/web3/payment/update/status`, {
                paymentId: paymentId,
                completed_at: completedAt,
                updated_by: updatedBy,
                status,
            });
            res.status(200).send({
                message: 'Payment updated successfully',
                data: response.data.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Payment could not be updated!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from payment',
                    error: JSON.stringify(err),
                });
            }
        }
    };
}
