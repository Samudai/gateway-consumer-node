import axios from 'axios';
import { Request, Response } from 'express';
import { FetchMemberType } from '../memberController/utils/enums';
import { Payment, IMember } from './utils/types';

export class PaymentController {
    addPayment = async (req: Request, res: Response) => {
        try {
            const payment: Payment = req.body.payment;
            const response = await axios.post(`${process.env.SERVICE_PAYMENT}/payment/add`, {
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
            }
            res.status(200).send({
                message: 'Payment added successfully',
                data: response.data,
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
            const response = await axios.get(`${process.env.SERVICE_PAYMENT}/payment/get/dao/${daoId}`);
            res.status(200).send({
                message: 'Payments retrieved successfully',
                data: response.data,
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
                    error: JSON.stringify(err.request),
                });
            }
        }
    };

    getPlatformPaymentsForMemember = async (req: Request, res: Response) => {
        try {
            const memberId = req.params.memberId;
            const response = await axios.get(`${process.env.SERVICE_PAYMENT}/payment/get/member/${memberId}`);
            res.status(200).send({
                message: 'Payments retrieved successfully',
                data: response.data,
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
                    error: JSON.stringify(err.request),
                });
            }
        }
    };

    getPaymentForTask = async (req: Request, res: Response) => {
        try {
            const taskId = req.params.taskId;
            const response = await axios.get(`${process.env.SERVICE_PAYMENT}/payment/get/task/${taskId}`);
            res.status(200).send({
                message: 'Payments retrieved successfully',
                data: response.data,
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
                    error: JSON.stringify(err.request),
                });
            }
        }
    };

    getPayment = async (req: Request, res: Response) => {
        try {
            const paymentId = req.params.paymentId;
            const response = await axios.get(`${process.env.SERVICE_PAYMENT}/payment/get/payment/${paymentId}`);
            res.status(200).send({
                message: 'Payment retrieved successfully',
                data: response.data,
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
                    error: JSON.stringify(err.request),
                });
            }
        }
    };

    updateStatus = async (req: Request, res: Response) => {
        try {
            const { paymentId, completedAt, updatedAt, status } = req.body.payment;
            const response = await axios.post(`${process.env.SERVICE_PAYMENT}/payment/update/status`, {
                paymentId,
                completedAt,
                updatedAt,
                status,
            });
            res.status(200).send({
                message: 'Payment updated successfully',
                data: response.data,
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
                    error: JSON.stringify(err.request),
                });
            }
        }
    };
}
