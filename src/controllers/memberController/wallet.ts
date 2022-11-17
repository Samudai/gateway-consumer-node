import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { AddSuccess, CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../helper/SuccessHandler';
import { Wallet } from './utils/types';

export class MemberWalletController {
    addMemberWallet = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.body.memberId;
            const walletAddress = req.body.walletAddress;
            const chainId = req.body.chainId;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/addwallet`, {
                member_id: memberId,
                wallet_address: walletAddress,
                chain_id: chainId,
            });
            next(new AddSuccess(result, 'MEMBER WALLET'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating a member'));
        }
    };

    createWallet = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const wallet: Wallet = req.body.wallet;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/wallet/create`, {
                wallet: wallet,
            });
            next(new CreateSuccess(result, 'WALLET'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a wallet'));
        }
    };

    updateWallet = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const wallet: Wallet = req.body.wallet;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/wallet/update`, {
                wallet: wallet,
            });
            next(new UpdateSuccess(result, 'WALLET'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating a wallet'));
        }
    };

    deleteWalletForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const wallet_add = req.params.walletAddress;
            const result = await axios.delete(`${process.env.SERVICE_MEMBER}/wallet/delete/${memberId}/${wallet_add}`);
            next(new DeleteSuccess(result, 'WALLET'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting a wallet'));
        }
    };

    getDefaultWallet = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/wallet/default/${memberId}`);
            next(new FetchSuccess(result, 'WALLET'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a wallet'));
        }
    };
}
