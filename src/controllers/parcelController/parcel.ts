import axios from 'axios';
import { Request, Response } from 'express';
import { Networks } from './utils/networks';
import { Auth, TxData } from './utils/types';

export class ParcelController {
    getSafes = async (req: Request, res: Response) => {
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
            res.status(200).json({ message: 'Safes retrieved successfully', data: response.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Could not fetch safes', error: err.response.data.err });
            } else {
                return res.status(500).send({ message: 'Error getting safes', error: err });
            }
        }
    };

    getSafeBalance = async (req: Request, res: Response) => {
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
            res.status(200).json({ message: 'Safe balance retrieved successfully', data: response.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Could not fetch safe balance', error: err.response.data.err });
            } else {
                return res.status(500).send({ message: 'Error getting safe balance', error: err });
            }
        }
    };

    createTx = async (req: Request, res: Response) => {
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
            res.status(200).json({ message: 'Transaction created successfully', data: response.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Could not create transaction', error: err.response.data.err });
            } else {
                return res.status(500).send({ message: 'Error creating transaction', error: err });
            }
        }
    };

    getSafeInfo = async (req: Request, res: Response) => {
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
            res.status(200).json({ message: 'Safe info retrieved successfully', data: response.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Could not fetch safe info', error: err.response.data.err });
            } else {
                return res.status(500).send({ message: 'Error getting safe info', error: err });
            }
        }
    };

    getProposalStatus = async (req: Request, res: Response) => {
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
            res.status(200).json({ message: 'Proposal status retrieved successfully', data: response.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Could not fetch proposal status', error: err.response.data.err });
            } else {
                return res.status(500).send({ message: 'Error getting proposal status', error: err });
            }
        }
    };
}
