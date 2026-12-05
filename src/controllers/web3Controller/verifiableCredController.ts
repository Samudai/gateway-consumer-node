import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, FetchSuccess } from '../../lib/helper/Responsehandler';

export class VerifiableCredController {
    /**
     * A type
     * @typedef {object} addVerC
     * @property {string} memberId - The memberId
     * @property {string} did - The did
     * @property {string} streamId - The streamId
     * @property {string} verifiableCredential - The verifiableCredential
     */

    /**
     * POST /api/web3/verifiablecred/add
     * @summary addVerifiableCred
     * @tags web3
     * @security BasicAuth
     * @param {addVerC} request.body.required - addVerC type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    addVerifiableCred = async (req: Request, res: Response, next: NextFunction) => {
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
            return new CreateSuccess(res, 'VERIFIABLE CREDENTIAL', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Could not create verifiable credential'));
        }
    };

    /**
     * GET /api/web3/verifiablecred/get/{memberId}
     * @summary getVerifiableCred
     * @tags web3
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getVerifiableCred = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id: string = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_WEB3}/web3/verifiablecred/get/${member_id}`);
            //console.log(result.data.data);
            if (result.data.data) {
                return new FetchSuccess(res, 'VERIFIABLE CREDENTIAL', result.data.data.verifiableCredential);
            } else {
                return new FetchSuccess(res, 'VERIFIABLE CREDENTIAL', []);
            }
        } catch (err: any) {
            return next(new ErrorException(err, 'Could not fetch verifiable credential'));
        }
    };
}
