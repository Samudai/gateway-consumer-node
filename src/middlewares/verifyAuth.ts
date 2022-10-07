import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { NotAuthorisedError } from '../errors/authError';
import { SiweMessage } from 'siwe';

interface MemberPayload {
    wallet_address: string;
    member_id: string;
}

declare global {
    namespace Express {
        interface Request {
            currentMember: MemberPayload;
        }
    }
}

export const verifyAuth = (req: Request, res: Response, next: NextFunction) => {
    // const jwtToken = req.session?.member?.jwt;

    // try {
    //   const payload = jwt.verify(jwtToken, process.env.JWT_KEY!) as MemberPayload;

    //   // if (payload.siwe.expirationTime && Date.parse(payload.siwe.expirationTime) >= Date.now()) {
    //   //   throw new NotAuthorisedError('Invalid token, User is not Authorized');
    //   // }

    //   req.currentMember = payload;
    // } catch (err) {
    //   throw new NotAuthorisedError('Invalid token, User is not Authorized');
    // }

    let jwtToken = req.headers['x-auth-token'] || req.headers.authorization || req.body.jwt;

    if (jwtToken.startsWith('Bearer ')) {
        jwtToken = jwtToken.slice(7, jwtToken.length);
    }

    try {
        const payload = jwt.verify(jwtToken, process.env.JWT_KEY!) as MemberPayload;

        // if (payload.siwe.expirationTime && Date.parse(payload.siwe.expirationTime) >= Date.now()) {
        //   throw new NotAuthorisedError('Invalid token, User is not Authorized');
        // }

        req.currentMember = payload;
    } catch (err) {
        throw new NotAuthorisedError('Invalid token, User is not Authorized');
    }

    next();
};
