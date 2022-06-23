import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { NotAuthorisedError } from '../errors/authError';
import { SiweMessage } from 'siwe';

interface MemberPayload {
  wallet_address: string;
  discord_id: string;
  siwe: SiweMessage;
}

declare global {
  namespace Express {
    interface Request {
      currentMember: MemberPayload;
    }
  }
}

export const verifyAuth = (req: Request, res: Response, next: NextFunction) => {
  const jwtToken = req.cookies.jwt;

  if (!jwtToken) {
    return next();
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
