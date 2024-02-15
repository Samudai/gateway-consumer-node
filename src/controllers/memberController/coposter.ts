// import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { AddSuccess } from '../../lib/helper/Responsehandler';
import { makeCastAdd, NobleEd25519Signer, FarcasterNetwork, makeLinkAdd } from '@farcaster/hub-nodejs';



export class CoposterController {
    createForcasterCast = async (req: Request, res: Response, next: NextFunction) => {
        try {
            let a = new Uint8Array(32);
            a = new TextEncoder().encode('0x82fa58ec537b59badbb2e3ae546fee4b8cf2ea8118f3839fa8a2e21ac12ebc7d');

            const pvt_key = '8f57be9a5aa2b4c64a7557a56448cc5f4ef8a868a93575fb265b5c3f1ed2e986';

            console.log(pvt_key.length);

            const ACCOUNT_PRIVATE_KEY = this.hexStringToUint8Array(pvt_key);
            // 0x9c3fdc9604b8ff82ef5e8ea2d431bc3381fd60d2
            // 0x82fa58ec537b59badbb2e3ae546fee4b8cf2ea8118f3839fa8a2e21ac12ebc7d
            // 8f57be9a5aa2b4c64a7557a56448cc5f4ef8a868a93575fb265b5c3f1ed2e986
            // const ACCOUNT_PRIVATE_KEY = a;
            console.log(ACCOUNT_PRIVATE_KEY);

            const FID = -1;
            const ed25519Signer = new NobleEd25519Signer(ACCOUNT_PRIVATE_KEY);
            const FC_NETWORK = FarcasterNetwork.MAINNET;
            const dataOptions = {
                fid: FID,
                network: FC_NETWORK,
            };

            const follow = await makeLinkAdd(
                {
                  type: 'follow',
                  targetFid: 5650,
                },
                dataOptions,
                ed25519Signer
              );
            // const cast = await makeCastAdd(
            //     {
            //         text: 'This is a cast!',
            //         embeds: [],
            //         embedsDeprecated: [],
            //         mentions: [],
            //         mentionsPositions: [],
            //     },
            //     dataOptions,
            //     ed25519Signer
            // );
            new AddSuccess(res, 'Forcaster Cast', follow);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while Creating Cast'));
        }
    };

    hexStringToUint8Array = (hexString: string): Uint8Array => {
        const bytes = [];
        for (let i = 0; i < hexString.length; i += 2) {
            bytes.push(parseInt(hexString.substr(i, 2), 15));
        }
        return new Uint8Array(bytes);
    };
}
