import axios from 'axios';
import { Request, Response } from 'express';
import { generateNonce } from 'siwe';
import { generateJWT } from '../../lib/jwt';
import { FetchMemberType } from './utils/enums';
import { Member } from './utils/types';

export class LoginController {
    // getNonce = async (req: Request, res: Response) => {
    //   const nonce = generateNonce();
    //   res.setHeader('Content-Type', 'text/plain');
    //   res
    //     .cookie('nonce', nonce, {
    //       sameSite: 'none',
    //       secure: true,
    //     })
    //     .status(200)
    //     .send(nonce);
    // };

    login = async (req: Request, res: Response) => {
        const wallet_address: string = req.body.walletAddress;
        const chain_id: number = req.body.chainId;
        const member: Member = req.body.member;

        let existingMember: any;
        let newMember: any;
        let dao_data: any;
        let onboardingStatus: boolean = false;
        try {
            // if (!req.body.message || !req.body.signature) {
            //   res.status(422).json({
            //     message: 'Expected message and signature',
            //   });
            //   return;
            // } else {
            //   nonce = await verifySignature(req.body.message, req.body.signature, req.body.userAddress, req.body.walletType);
            // }

            // if (!('nonce' in req.cookies) || req.cookies['nonce'] !== nonce) {
            //   res.status(422).json({
            //     message: `Invalid nonce.`,
            //   });
            //   return;
            // }
            try {
                existingMember = await axios.post(`${process.env.SERVICE_MEMBER}/member/fetch`, {
                    type: FetchMemberType.WALLET_ADDRESS,
                    wallet_address,
                });

                // const onboardingResult = await axios.get(
                //     `${process.env.SERVICE_MEMBER}/member/onboarding/${existingMember.data.member_id}`
                // );
                // if (!onboardingResult.data) {
                //     if (
                //         onboardingResult.data.onboarding.admin === false &&
                //         onboardingResult.data.onboarding.member === false
                //     ) {
                //         onboardingStatus = false;
                //     } else if (
                //         onboardingResult.data.onboarding.admin === true ||
                //         onboardingResult.data.onboarding.member === true
                //     ) {
                //         onboardingStatus = true;
                //     } else {
                //         onboardingStatus = false;
                //     }
                // } else {
                //     onboardingStatus = false;
                // }

                //console.log('onboarding', onboardingStatus);
            } catch (err: any) {
                if (err.response) {
                    newMember = await axios.post(`${process.env.SERVICE_MEMBER}/member/create`, {
                        member,
                        chain_id,
                        wallet_address,
                    });
                } else if (err.request) {
                    return res.status(500).send({
                        message: 'Error while requesting data from member',
                        error: JSON.stringify(err.request),
                    });
                }
            }

            if (existingMember) {
                try {
                    dao_data = await axios.get(
                        `${process.env.SERVICE_DAO}/dao/getbymemberid/${existingMember!.data.member.member_id}`
                    );
                } catch (err: any) {
                    if (err.response) {
                        dao_data = null;
                    } else {
                        return res.status(500).send({
                            message: 'Error while requesting data from dao',
                            error: JSON.stringify(err),
                        });
                    }
                }

                const memberJWT = generateJWT(wallet_address, existingMember!.data.member.member_id);

                res.status(200).send({
                    message: 'Successfully fetched member',
                    data: { member: existingMember.data.member, daoData: dao_data?.data.dao, jwt: memberJWT },
                });
            } else {
                const memberJWT = generateJWT(wallet_address, newMember.data.member_id);

                res.status(200).send({
                    message: 'Successfully created member',
                    data: { member: newMember.data, jwt: memberJWT },
                });
            }
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while login a member', error: err.response.data });
            } else {
                res.status(500).send({
                    message: 'Error while requesting data',
                    error: JSON.stringify(err),
                });
            }
        }
    };
}
