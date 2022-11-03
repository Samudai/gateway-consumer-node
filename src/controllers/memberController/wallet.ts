import axios from 'axios';
import { Request, Response } from 'express';
import { Wallet } from './utils/types';

export class MemberWalletController {
    addMemberWallet = async (req: Request, res: Response) => {
        try {
            const memberId = req.body.memberId;
            const walletAddress = req.body.walletAddress;
            const chainId = req.body.chainId;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/addwallet`, {
                member_id: memberId,
                wallet_address: walletAddress,
                chain_id: chainId,
            });
            return res.status(201).send({
                message: 'Member wallet added successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating a member', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    createWallet = async (req: Request, res: Response) => {
        try {
            const wallet: Wallet = req.body.wallet;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/wallet/create`, {
                wallet: wallet,
            });
            return res.status(201).send({
                message: 'Wallet created successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while creating a wallet', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateWallet = async (req: Request, res: Response) => {
        try {
            const wallet: Wallet = req.body.wallet;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/wallet/update`, {
                wallet: wallet,
            });
            return res.status(201).send({
                message: 'Wallet updated successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating a wallet', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    deleteWalletForMember = async (req: Request, res: Response) => {
        try {
            const memberId = req.params.memberId;
            const wallet_add = req.params.walletAddress;
            const result = await axios.delete(`${process.env.SERVICE_MEMBER}/wallet/delete/${memberId}/${wallet_add}`);
            return res.status(200).send({
                message: 'Wallet deleted successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while deleting a wallet', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getDefaultWallet = async (req: Request, res: Response) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/wallet/default/${memberId}`);
            return res.status(200).send({
                message: 'Wallet fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching a wallet', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
