import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { NotAuthorisedError } from '../errors/authError';

export const adminRoleAuth = (roleAccess: string, req: Request, res: Response, next: NextFunction) => {
  if (!roleAccess) {
    throw new NotAuthorisedError('Member does not have access for this action');
  }

  next();
};


export const memberRoleAuth = (roleAccess: string, req: Request, res: Response, next: NextFunction) => {
  if (!roleAccess) {
    throw new NotAuthorisedError('Member does not have access for this action');
  }

  next();
}