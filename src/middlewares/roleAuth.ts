import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { NotAuthorisedError } from '../errors/authError';
import { SiweMessage } from 'siwe';
import { getAccessRoles } from '../lib/helpers';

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

export const adminRoleAuth = async (req: Request, res: Response, next: NextFunction) => {
  const payload = jwt.verify(req.cookies.jwt, process.env.JWT_KEY!) as MemberPayload;
  const result = await getAccessRoles(payload.discord_id, req.query.guildId);
  if (!result.admin) {
    return res.status(404).send({ message: 'Member does not have access for this action' });
  }

  next();
};

export const memberRoleAuth = async (req: Request, res: Response, next: NextFunction) => {
  const payload = jwt.verify(req.cookies.jwt, process.env.JWT_KEY!) as MemberPayload;
  const result = await getAccessRoles(payload.discord_id, req.query.guildId);
  if (!result.view_access) {
    return res.status(404).send({ message: 'Member does not have access for this action' });
  }

  next();
};
