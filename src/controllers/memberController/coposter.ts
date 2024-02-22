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

    createFarcasterCast = async (req: Request, res: Response, next: NextFunction) => {
        
    }
}
