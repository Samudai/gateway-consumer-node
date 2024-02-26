// import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { AddSuccess, CreateSuccess, FetchSuccess } from '../../lib/helper/Responsehandler';
import { makeCastAdd, NobleEd25519Signer, FarcasterNetwork, makeLinkAdd } from '@farcaster/hub-nodejs';
import { createAppClient, viemConnector, createWalletClient, parseSignInURI } from '@farcaster/auth-client';
import axios from 'axios';
const path = require('path');
export class CoposterController {
    MNEMONIC = 'trophy iron man course strike shoot mind type arrest boat usage business';
    OP_PROVIDER_URL = '<REQUIRED>';

    HUB_URL = 'nemes.farcaster.xyz:2283'; // URL + Port of the Hub
    HUB_USERNAME = ''; // Username for auth, leave blank if not using TLS
    HUB_PASS = ''; // Password for auth, leave blank if not using TLS
    USE_SSL = false; // set to true if talking to a hub that uses SSL (3rd party hosted hubs or hubs that require auth)
    FC_NETWORK = FarcasterNetwork.MAINNET; // Network of the Hub

    appClient = createAppClient({
        relay: 'https://relay.farcaster.xyz',
        ethereum: viemConnector(),
    });
    walletClient = createWalletClient({
        relay: 'https://relay.farcaster.xyz',
        ethereum: viemConnector(),
    });

    // createFarcasterCast = async (req: Request, res: Response, next: NextFunction) => {
    //     try {
    //         let a = new Uint8Array(32);
    //         a = new TextEncoder().encode('');

    //         const pvt_key = '';

    //         console.log(pvt_key.length);

    //         const ACCOUNT_PRIVATE_KEY = this.hexStringToUint8Array(pvt_key);
    //         console.log(ACCOUNT_PRIVATE_KEY);

    //         const FID = -1;
    //         const ed25519Signer = new NobleEd25519Signer(ACCOUNT_PRIVATE_KEY);
    //         const FC_NETWORK = FarcasterNetwork.MAINNET;
    //         const dataOptions = {
    //             fid: FID,
    //             network: FC_NETWORK,
    //         };

    //         const follow = await makeLinkAdd(
    //             {
    //                 type: 'follow',
    //                 targetFid: 5650,
    //             },
    //             dataOptions,
    //             ed25519Signer
    //         );
    //         // const cast = await makeCastAdd(
    //         //     {
    //         //         text: 'This is a cast!',
    //         //         embeds: [],
    //         //         embedsDeprecated: [],
    //         //         mentions: [],
    //         //         mentionsPositions: [],
    //         //     },
    //         //     dataOptions,
    //         //     ed25519Signer
    //         // );
    //         new AddSuccess(res, 'Forcaster Cast', follow);
    //     } catch (err: any) {
    //         next(new ErrorException(err, 'Error while Creating Cast'));
    //     }
    // };

    // hexStringToUint8Array = (hexString: string): Uint8Array => {
    //     const bytes = [];
    //     for (let i = 0; i < hexString.length; i += 2) {
    //         bytes.push(parseInt(hexString.substr(i, 2), 15));
    //     }
    //     return new Uint8Array(bytes);
    // };

    farcasterOauth = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const channel = await this.appClient.createChannel({
                siweUri: 'https://dev.samudai.xyz/login',
                domain: 'samudai.xyz',
            });

            new FetchSuccess(res, 'Channel', channel);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while Creating Cast'));
        }
    };

    farcasterOauthStatus = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const channelId = req.body.channelId;

            const status = await this.appClient.status({
                channelToken: channelId,
            });
            new FetchSuccess(res, 'Channel', status);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while Creating Cast'));
        }
    };
    farcasterWalletClientParse = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const uri = req.body.uri;
            const params = parseSignInURI(this.walletClient, { uri: uri });
            new FetchSuccess(res, 'Channel', params);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while Creating Cast'));
        }
    };
    neynarOauth = async (req: Request, res: Response, next: NextFunction) => {
        try {
            res.sendFile(path.join(__dirname, '../../public/farcasterOauth.html'));
        } catch (err: any) {
            next(new ErrorException(err, 'Error while Creating Cast'));
        }
    };

    createUser = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const body = req.body;

            const data = {
                is_authenticated: body.is_authenticated,
                signer_uuid: body.signer_uuid,
                fid: body.fid,
            };
            console.log(data);

            const result = await axios.post(`${process.env.SERVICE_MEMBER}/coposter/user/add`, {
                coposter_user: data,
            });

            res.setHeader('coposter_user', result.data.coposterUserId);
            new CreateSuccess(res, 'Coposter User', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while Creating Cast'));
        }
    };

    getFarcasterUserDetails = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const coposter_user_id = req.params.coposterUserId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/coposter/getuser/byId/${coposter_user_id}`);
            const fid = result.data.coposterUser.fid;
            console.log('FID', fid);
            const user = await axios.get(`https://api.neynar.com/v2/farcaster/user/bulk?fids=${fid}`, {
                headers: {
                    api_key: process.env.NEYNAR_API_KEY!,
                },
            });
            const userDetails = {
                username: user.data.users[0].username,
                displayName: user.data.users[0].display_name,
                pfp_url: user.data.users[0].pfp_url,
            };
            new FetchSuccess(res, 'Coposter User', userDetails);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while Creating Cast'));
        }
    };
    sendMultipleCast = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const coposter_user_id = req.body.coposterUserId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/coposter/getuser/byId/${coposter_user_id}`);
            const signer_uuid = result.data.coposterUser.signer_uuid;
            const fid = result.data.coposterUser.fid;
            const textMessageArray = req.body.textMessageArray;
            let prev_hash = '';
            for (let i = 0; i < textMessageArray.length; i++) {
                const textMessage = textMessageArray[i];
                if (prev_hash !== '') {
                    const createCast = await axios.post(
                        `https://api.neynar.com/v2/farcaster/cast`,
                        {
                            signer_uuid: signer_uuid,
                            text: textMessage,
                            parent: prev_hash,
                        },
                        {
                            headers: {
                                api_key: process.env.NEYNAR_API_KEY!,
                            },
                        }
                    );
                    prev_hash = await createCast.data.cast.hash;
                } else {
                    const createCast = await axios.post(
                        `https://api.neynar.com/v2/farcaster/cast`,
                        {
                            signer_uuid: signer_uuid,
                            text: textMessage,
                        },
                        {
                            headers: {
                                api_key: process.env.NEYNAR_API_KEY!,
                            },
                        }
                    );
                    prev_hash = await createCast.data.cast.hash;
                }
            }
            new CreateSuccess(res, 'Coposter User', { success: 'true' });
        } catch (err: any) {
            next(new ErrorException(err, 'Error while Creating Cast'));
        }
    };
    sendMultipleTweet = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const accessToken = req.headers['access_token'] || req.headers.access_token || req.body.access_token;
            const textMessageArray = req.body.textMessageArray;
            let prev_tweet_id = '';
            for (let i = 0; i < textMessageArray.length; i++) {
                const textMessage = textMessageArray[i];
                console.log('PREV_ID', prev_tweet_id);
                if (prev_tweet_id !== '') {
                    const createTweet = await axios.post(
                        `https://api.twitter.com/2/tweets`,
                        {
                            text: textMessage,
                            reply: {
                                in_reply_to_tweet_id: prev_tweet_id,
                            },
                        },
                        {
                            headers: {
                                'Content-Type': 'application/json',
                                Authorization: `Bearer ${accessToken}`,
                            },
                        }
                    );
                    prev_tweet_id = await createTweet.data.data.id;
                    console.log('PREV', createTweet.data.data.id);
                } else {
                    const createTweet = await axios.post(
                        `https://api.twitter.com/2/tweets`,
                        {
                            text: textMessage,
                        },
                        {
                            headers: {
                                'Content-Type': 'application/json',
                                Authorization: `Bearer ${accessToken}`,
                            },
                        }
                    );
                    prev_tweet_id = await createTweet.data.data.id;
                    console.log('PREV', createTweet.data.data.id);
                }
            }
            new CreateSuccess(res, 'Twitter User', { success: 'true' });
        } catch (err: any) {
            next(new ErrorException(err, 'Error while Creating a Tweet'));
        }
    };
    replyToPrevCast = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const coposter_user_id = req.body.coposterUserId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/coposter/getuser/byId/${coposter_user_id}`);
            const signer_uuid = result.data.coposterUser.signer_uuid;
            const fid = result.data.coposterUser.fid;
            const replyText = req.body.replyText;
            const getCast = await axios.get(
                `https://api.neynar.com/v2/farcaster/feed?feed_type=filter&filter_type=fids&fids=${fid}&with_recasts=false&with_replies=false&limit=1'`,
                {
                    headers: {
                        api_key: process.env.NEYNAR_API_KEY!,
                    },
                }
            );
            const prev_hash = await getCast.data.casts[0].hash;
            if (prev_hash) {
                const createCast = await axios.post(
                    `https://api.neynar.com/v2/farcaster/cast`,
                    {
                        signer_uuid: signer_uuid,
                        text: replyText,
                        parent: prev_hash,
                    },
                    {
                        headers: {
                            api_key: process.env.NEYNAR_API_KEY!,
                        },
                    }
                );
                new CreateSuccess(res, 'Reply to Cast', createCast);
            }
        } catch (err: any) {
            next(new ErrorException(err, 'Error while Creating a Tweet'));
        }
    };
}
