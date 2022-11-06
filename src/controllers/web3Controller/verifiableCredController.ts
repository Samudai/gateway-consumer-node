import axios from 'axios';
import { Request, Response } from 'express';

export class VerifiableCredController {
    addVerifiableCred = async (req: Request, res: Response) => {
        try {
            const member_id: string = req.body.memberId;
            const did: string = req.body.did;
            const stream_id: string = req.body.streamId;
            const verifiableCredential: any = req.body.verifiableCredential;
            const result = await axios.post(`${process.env.SERVICE_WEB3}/web3/verifiablecred/add`, {
                member_id: member_id,
                did: did,
                stream_id: stream_id,
                verifiableCredential: verifiableCredential,
            });
            res.status(201).json({ message: 'Verifiable Credential creating Successfully', data: result.data });
        } catch (err: any) {
            console.log(err);
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Could not create verifiable credential', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Error creating verifiable credential', error: err });
            }
        }
    };

    getVerifiableCred = async (req: Request, res: Response) => {
        try {
            const member_id: string = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_WEB3}/web3/verifiablecred/get/${member_id}`);
            console.log(result.data.data);
            if (result.data.data) {
                return res.status(200).json({
                    message: 'Verifiable Credential fetched Successfully',
                    data: result.data.data.verifiableCredential,
                });
            } else {
                return res.status(200).json({ message: 'Verifiable Credential fetched Successfully', data: [] });
            }
        } catch (err: any) {
            console.log(err);
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Could not fetch verifiable credential', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Error fetching verifiable credential', error: err });
            }
        }
    };
}
