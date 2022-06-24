import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { NotAuthorisedError } from '../errors/authError';

export const adminRoleAuth = (req: Request, res: Response, next: NextFunction) => {
  if (!req.body.admin || !req.params.admin) {
    throw new NotAuthorisedError('Member does not have access for this action');
  }

  next();
};

export const memberRoleAuth = (req: Request, res: Response, next: NextFunction) => {
  if (!req.body.view_access || !req.params.view_access) {
    throw new NotAuthorisedError('Member does not have access for this action');
  }

  next();
};
