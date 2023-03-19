import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { AddSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { getMemberByWallet } from '../../lib/memberUtils';
import { FetchMemberType } from '../memberController/utils/enums';
import { MemberReward } from '../memberController/utils/types';
import { IMember, Payment } from './utils/types';

export class PaymentController {
    /**
     * A type
     * @typedef {object} addPay
     * @property {Payment} payment - The payment
     * @property {MemberReward} reward - The reward
     */

    /**
     * POST /api/payment/add
     * @summary addPayment
     * @tags payment
     * @security BasicAuth
     * @param {addPay} request.body.required - addPay type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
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

    /**
     * GET /api/payment/get/dao/{daoId}
     * @summary getPlatformPaymentsForDAO
     * @tags payment
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getPlatformPaymentsForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const response = await axios.get(`${process.env.SERVICE_WEB3}/web3/payment/get/${daoId}`);

            return new FetchSuccess(res, 'Payments for DAO', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Payment could not be retrieved!'));
        }
    };

    /**
     * GET /api/payment/get/member/{memberId}
     * @summary getPlatformPaymentsForMember
     * @tags payment
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getPlatformPaymentsForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const response = await axios.get(`${process.env.SERVICE_WEB3}/web3/payment/get/member/${memberId}`);
            return new FetchSuccess(res, 'Payments for Member', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Payment could not be retrieved!'));
        }
    };

    /**
     * GET /api/payment/get/task/{taskId}
     * @summary getPaymentForTask
     * @tags payment
     * @security BasicAuth
     * @param {string} taskId.path - Enter a taskId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getPaymentForTask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const taskId = req.params.taskId;
            const response = await axios.get(`${process.env.SERVICE_WEB3}/web3/payment/get/task/${taskId}`);
            return new FetchSuccess(res, 'Payment for task', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Payment could not be retrieved!'));
        }
    };

    /**
     * GET /api/payment/get/payment/{paymentId}
     * @summary getPayment
     * @tags payment
     * @security BasicAuth
     * @param {string} paymentId.path - Enter a paymentId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getPayment = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const paymentId = req.params.paymentId;
            const response = await axios.get(`${process.env.SERVICE_WEB3}/web3/payment/get/payment/${paymentId}`);
            return new FetchSuccess(res, 'Payment', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Payment could not be retrieved!'));
        }
    };

    /**
     * A type
     * @typedef {object} updateStat
     * @property {string} paymentId - The paymentId
     * @property {string} completedAt - The completedAt
     * @property {string} updatedBy - The updatedBy
     * @property {string} status - The status
     */

    /**
     * POST /api/payment/update/status
     * @summary updateStatus
     * @tags payment
     * @security BasicAuth
     * @param {updateStat} request.body.required - updateStat type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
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
