import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { NotAuthorisedError } from '../errors/authError';
import { SiweMessage } from 'siwe';

interface UserPayload {
  wallet_address: string;
  discord_id: string;
  siwe: SiweMessage;
}

declare global {
  namespace Express {
    interface Request {
      currentMember: UserPayload;
    }
  }
}

export const verifyAuth = (req: Request, res: Response, next: NextFunction) => {
  const jwt = req.cookies.jwt;

  if (!jwt) {
    return next();
  }

  try {
    const payload = jwt.verify(jwt, process.env.JWT_KEY!) as UserPayload;
    req.currentMember = payload;
  } catch (err) {
    throw new NotAuthorisedError('Invalid token, User is not Authorized');
  }

  next();
};
