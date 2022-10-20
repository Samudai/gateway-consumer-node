import axios from 'axios';
import { Request, Response } from 'express';
import { AccessControlConditions, ResourceId } from './utils/types';

export class TokenGatingController {
    addTokenGating = async (req: Request, res: Response) => {
        try {
            const dao_id: string = req.body.daoId;
            const accessControlConditions: AccessControlConditions = req.body.accessControlConditions;
            const resourceId: ResourceId = req.body.resourceId;
            const result = await axios.post(`${process.env.SERVICE_WEB3}/web3/tokengating/add`, {
                dao_id,
                accessControlConditions,
                resourceId,
            });
            if (result.status === 201) {
                const result = await axios.post(`${process.env.SERVICE_DAO}/tokengating/create`, {
                    token_gating: {
                        dao_id: dao_id,
                        type:
                            accessControlConditions.standardContractType === ''
                                ? 'ETH'
                                : accessControlConditions.standardContractType,
                        contract_address:
                            accessControlConditions.contractAddress === ''
                                ? '0x0000000000000000000000000000000000000000'
                                : accessControlConditions.contractAddress,
                        minimum_value: accessControlConditions.returnValueTest.value,
                        chain_id: 10,
                        jwt: 'jwt',
                    },
                });
            }
            res.status(201).json({ message: 'Token Gating creating Successfully', data: result.data.data });
        } catch (err: any) {
            console.log(err);
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Could not create token gating', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Error creating token gating', error: err });
            }
        }
    };

    getTokenGating = async (req: Request, res: Response) => {
        try {
            const dao_id: string = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_WEB3}/web3/tokengating/get/${dao_id}`);
            res.status(200).json({ message: 'Token Gating fetched Successfully', data: result.data.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Could not fetch token gating', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Error fetching token gating', error: err });
            }
        }
    };

    deleteTokenGating = async (req: Request, res: Response) => {
        try {
            const dao_id: string = req.params.daoId;
            const result = await axios.delete(`${process.env.SERVICE_WEB3}/web3/tokengating/delete/${dao_id}`);
            res.status(200).json({ message: 'Token Gating deleted Successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Could not delete token gating', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Error deleting token gating', error: err });
            }
        }
    };
}
