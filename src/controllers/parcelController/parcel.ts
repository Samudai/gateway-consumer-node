import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, FetchSuccess } from '../../lib/helper/Responsehandler';
import { Networks } from './utils/networks';
import { Auth, TxData } from './utils/types';

export class ParcelController {
    /**
     * A type
     * @typedef {object} getSf
     * @property {Auth} auth - The auth
     * @property {number} chainId - The chainId
     * @property {string} proposalId - The proposalId
     * @property {string} safeAddress - The safeAddress
     * @property {TxData} txData - The txData
     */

    /**
     * POST /api/parcel/get/safes
     * @summary getSafes
     * @tags parcel
     * @security BasicAuth
     * @param {getSf} request.body.required - getSf type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    getSafes = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const auth: Auth = req.body.auth;
            const chainId: number = req.body.chainId;
            const network = Networks.find((network) => network.chainId === chainId);
            const url = network?.url;
            const apiKey = network?.API_KEY;
            const response = await axios.post(
                `${url}/safes`,
                {
                    auth: {
                        walletAddress: auth.walletAddress,
                        signature: auth.signature,
                        auth_msg: auth.auth_msg,
                    },
                },
                {
                    headers: {
                        'x-parcel-app-token': apiKey!,
                        'x-parcel-network': chainId,
                    },
                }
            );
            return new FetchSuccess(res, 'SAFES', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Could not fetch safes'));
        }
    };

    /**
     * POST /api/parcel/get/balance
     * @summary getSafeBalance
     * @tags parcel
     * @security BasicAuth
     * @param {getSf} request.body.required - getSf type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    getSafeBalance = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const auth: Auth = req.body.auth;
            const chainId: number = req.body.chainId;
            const safeAddress: string = req.body.safeAddress;
            const network = Networks.find((network) => network.chainId === chainId);
            const url = network?.url;
            const apiKey = network?.API_KEY;
            const response = await axios.post(
                `${url}/safes/balances/${safeAddress}`,
                {
                    auth: {
                        walletAddress: auth.walletAddress,
                        signature: auth.signature,
                        auth_msg: auth.auth_msg,
                    },
                },
                {
                    headers: {
                        'x-parcel-app-token': apiKey!,
                        'x-parcel-network': chainId,
                    },
                }
            );
            return new FetchSuccess(res, 'SAFE BALANCE', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Could not fetch safe balance'));
        }
    };

    /**
     * POST /api/parcel/create
     * @summary createTx
     * @tags parcel
     * @security BasicAuth
     * @param {getSf} request.body.required - getSf type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createTx = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const auth: Auth = req.body.auth;
            const chainId: number = req.body.chainId;
            const txData: TxData = req.body.txData;
            const safeAddress: string = req.body.safeAddress;
            const network = Networks.find((network) => network.chainId === chainId);
            const url = network?.url;
            const apiKey = network?.API_KEY;

            const response = await axios.post(
                `${url}/safes/transaction/${safeAddress}`,
                {
                    auth: {
                        walletAddress: auth.walletAddress,
                        signature: auth.signature,
                        auth_msg: auth.auth_msg,
                    },
                    txData: txData,
                },
                {
                    headers: {
                        'x-parcel-app-token': apiKey!,
                        'x-parcel-network': chainId,
                    },
                }
            );
            return new CreateSuccess(res, 'TRANSACTION', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Could not create transaction'));
        }
    };

    /**
     * POST /api/parcel/get/safeInfo
     * @summary getSafeInfo
     * @tags parcel
     * @security BasicAuth
     * @param {getSf} request.body.required - getSf type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    getSafeInfo = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const auth: Auth = req.body.auth;
            const chainId: number = req.body.chainId;
            const safeAddress: string = req.body.safeAddress;
            const network = Networks.find((network) => network.chainId === chainId);
            const url = network?.url;
            const apiKey = network?.API_KEY;

            const response = await axios.post(
                `${url}/safes/${safeAddress}`,
                {
                    auth: {
                        walletAddress: auth.walletAddress,
                        signature: auth.signature,
                        auth_msg: auth.auth_msg,
                    },
                },
                {
                    headers: {
                        'x-parcel-app-token': apiKey!,
                        'x-parcel-network': chainId,
                    },
                }
            );
            return new FetchSuccess(res, 'SAFE INFO', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Could not fetch safe info'));
        }
    };

    /**
     * POST /api/parcel/get/status
     * @summary getProposalStatus
     * @tags parcel
     * @security BasicAuth
     * @param {getSf} request.body.required - getSf type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    getProposalStatus = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const chainId: number = req.body.chainId;
            const proposalId: string = req.body.proposalId;
            const network = Networks.find((network) => network.chainId === chainId);
            const url = network?.url;
            const apiKey = network?.API_KEY;

            const response = await axios.get(`${url}/transaction/${proposalId}`, {
                headers: {
                    'x-parcel-app-token': apiKey!,
                    'x-parcel-network': chainId,
                },
            });
            return new FetchSuccess(res, 'PROPOSAL STATUS', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Could not fetch proposal status'));
        }
    };
}
