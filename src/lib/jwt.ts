import jwt from 'jsonwebtoken';
import { SiweMessage } from 'siwe';

export const generateJWT = (wallet_address: string, discord_id: string ) => {
    return jwt.sign(
        {
        wallet_address,
        discord_id,
        },
        process.env.JWT_KEY!
    );
}