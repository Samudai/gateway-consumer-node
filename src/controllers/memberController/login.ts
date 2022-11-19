import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { FetchSuccess } from '../../helper/SuccessHandler';
import { generateJWT } from '../../lib/jwt';
import { getNextStepForMember } from '../../lib/nextstep';
import { MemberOnboardingFlow, MemberOnboardingFlowStep } from '../../utils/enums';
import { FetchMemberType } from './utils/enums';
import { Member } from './utils/types';

export class LoginController {
    // getNonce = async (req: Request, res: Response, next: NextFunction) => {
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

    login = async (req: Request, res: Response, next: NextFunction) => {
        const walletAddress: string = req.body.walletAddress;
        const chainId: number = req.body.chainId;
        const member: Member = req.body.member;
        const inviteCode: string = req.body.inviteCode;

        let existingMember: any;
        let newMember: any;
        let dao_data: any;
        let onboardingStatus: boolean = false;
        //let onboardingStepValue = 0;
        let member_type = '';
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
                    wallet_address: walletAddress,
                });

                const onboardingResult = await axios.get(
                    `${process.env.SERVICE_MEMBER}/onboarding/${existingMember.data.member.member_id}`
                );

                if (onboardingResult.data) {
                    if (
                        onboardingResult.data.onboarding.admin === false &&
                        onboardingResult.data.onboarding.contributor === false
                    ) {
                        onboardingStatus = false;
                    } else if (
                        onboardingResult.data.onboarding.admin === true ||
                        onboardingResult.data.onboarding.contributor === true
                    ) {
                        onboardingStatus = true;
                    } else {
                        onboardingStatus = false;
                    }
                } else {
                    onboardingStatus = false;
                }
            } catch (err: any) {
                if (err.response) {
                    newMember = await axios.post(`${process.env.SERVICE_MEMBER}/member/create`, {
                        member: member,
                        chain_id: chainId,
                        wallet_address: walletAddress,
                        invite_code: inviteCode,
                    });

                    if (newMember.status === 200) {
                        const result = await axios.post(`${process.env.SERVICE_ACTIVITY}/onboarding/add`, {
                            link_id: newMember.data.member_id,
                            step_id: MemberOnboardingFlowStep.LOGIN,
                            value: {
                                wallet_address: walletAddress,
                                chain_id: chainId,
                                member: member,
                            },
                        });
                    }
                } else if (err.request) {
                    return res.status(500).send({
                        message: 'Error while requesting data from member',
                        error: JSON.stringify(err),
                    });
                }
            }

            //console.log('existingMember', existingMember);

            if (existingMember && onboardingStatus) {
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

                const memberJWT = generateJWT(existingMember!.data.member.member_id);
                res.status(200).send({
                    message: 'Successfully fetched member',
                    data: {
                        isOnboarded: true,
                        member: existingMember.data.member,
                        daoData: dao_data?.data.dao,
                        jwt: memberJWT,
                    },
                });
            } else if (existingMember && !onboardingStatus) {
                const memberJWT = generateJWT(existingMember!.data.member.member_id);

                const {
                    nextStep,
                    onboardingData,
                    member_type,
                    onboardingIntegration,
                    guildInfoResponse,
                    memberGuildsResponse,
                } = await getNextStepForMember(existingMember.data.member.member_id);

                console.log('nextStep', nextStep);
                console.log('onboardingData', onboardingData);
                console.log('member_type', member_type);
                console.log('onboardingIntegration', onboardingIntegration);
                console.log('discord_bot', discord_bot);

                res.status(200).send({
                    message: 'Member not onboarded',
                    data: {
                        goTo: nextStep,
                        isOnboarded: false,
                        member_type: member_type,
                        onboardingIntegration: onboardingIntegration,
                        member: existingMember.data.member,
                        onboardingData: onboardingData,
                        guildInfo: guildInfoResponse,
                        memberGuilds: memberGuildsResponse,
                        jwt: memberJWT,
                    },
                });

                //console.log('getOnboardingStep', onboardingStep.data.data.steps);
            } else {
                {
                    const memberJWT = generateJWT(newMember.data.member_id);

                    res.status(200).send({
                        message: 'Successfully created member',
                        data: {
                            isOnboarded: false,
                            goTo: MemberOnboardingFlow[1],
                            member: newMember.data,
                            jwt: memberJWT,
                        },
                    });
                }
            }
            // res.status(200).send({
            //     message: 'Successfully created member',
            //     data: { member: newMember.data, jwt: 'jwt' },
            // });
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while logging in a member'));
        }
    };

    demoLogin = async (req: Request, res: Response, next: NextFunction) => {
        const walletAddress: string = req.body.walletAddress;
        const chainId: number = req.body.chainId;
        const member: Member = req.body.member;

        let existingMember: any;
        let newMember: any;

        try {
            try {
                existingMember = await axios.post(`${process.env.SERVICE_MEMBER}/member/fetch`, {
                    type: FetchMemberType.WALLET_ADDRESS,
                    wallet_address: walletAddress,
                });
            } catch (err: any) {
                if (err.response) {
                    newMember = await axios.post(`${process.env.SERVICE_MEMBER}/member/create`, {
                        member: member,
                        chain_id: chainId,
                        wallet_address: walletAddress,
                    });
                } else if (err.request) {
                    return res.status(500).send({
                        message: 'Error while requesting data from member',
                        error: JSON.stringify(err),
                    });
                }
            }

            if (existingMember) {
                res.status(200).send({
                    message: 'Successfully fetched member',
                    data: {
                        member: existingMember.data.member,
                    },
                });
            } else {
                res.status(200).send({
                    message: 'Successfully created member',
                    data: {
                        member: newMember.data,
                    },
                });
            }
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while logging in a member'));
        }
    };

    demoLogin = async (req: Request, res: Response) => {
        const walletAddress: string = req.body.walletAddress;
        const chainId: number = req.body.chainId;
        const member: Member = req.body.member;

        let existingMember: any;
        let newMember: any;

        try {
            try {
                existingMember = await axios.post(`${process.env.SERVICE_MEMBER}/member/fetch`, {
                    type: FetchMemberType.WALLET_ADDRESS,
                    wallet_address: walletAddress,
                });
            } catch (err: any) {
                if (err.response) {
                    newMember = await axios.post(`${process.env.SERVICE_MEMBER}/member/create`, {
                        member: member,
                        chain_id: chainId,
                        wallet_address: walletAddress,
                    });
                } else if (err.request) {
                    return res.status(500).send({
                        message: 'Error while requesting data from member',
                        error: JSON.stringify(err),
                    });
                }
            }

            if (existingMember) {
                res.status(200).send({
                    message: 'Successfully fetched member',
                    data: {
                        member: existingMember.data.member,
                    },
                });
            } else {
                res.status(200).send({
                    message: 'Successfully created member',
                    data: {
                        member: newMember.data,
                    },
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
