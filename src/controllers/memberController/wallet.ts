import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import {
    AddSuccess,
    CreateSuccess,
    DeleteSuccess,
    FetchSuccess,
    UpdateSuccess,
} from '../../lib/helper/Responsehandler';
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
            return new AddSuccess(res, 'MEMBER WALLET', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating a member'));
        }
    };

    /**
     * POST /api/member/wallet/create
     * @summary createWallet
     * @tags member
     * @security BasicAuth
     * @param {Wallet} request.body.required - Wallet type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createWallet = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const wallet: Wallet = req.body.wallet;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/wallet/create`, {
                wallet: wallet,
            });
            return new CreateSuccess(res, 'WALLET', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a wallet'));
        }
    };

    /**
     * POST /api/member/wallet/update
     * @summary updateWallet
     * @tags member
     * @security BasicAuth
     * @param {Wallet} request.body.required - Wallet type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    updateWallet = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const wallet: Wallet = req.body.wallet;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/wallet/update`, {
                wallet: wallet,
            });
            return new UpdateSuccess(res, 'WALLET', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating a wallet'));
        }
    };

    /**
     * DELETE /api/member/wallet/delete/{memberId}/{walletAddress}
     * @summary deleteWalletForMember
     * @tags member
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @param {string} walletAddress.path - Enter a walletAddress
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteWalletForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const wallet_add = req.params.walletAddress;
            const result = await axios.delete(`${process.env.SERVICE_MEMBER}/wallet/delete/${memberId}/${wallet_add}`);
            return new DeleteSuccess(res, 'WALLET', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a wallet'));
        }
    };

    /**
     * GET /api/member/wallet/default/{memberId}
     * @summary getDefaultWallet
     * @tags member
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getDefaultWallet = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/wallet/default/${memberId}`);
            return new FetchSuccess(res, 'WALLET', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a wallet'));
        }
    };
}
