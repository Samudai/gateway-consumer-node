import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { NotAuthorisedError } from '../errors/authError';

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  // const jwt = req.cookies.jwt;

  // if (!jwt) {
  //   throw new NotAuthorisedError('Token not provided');
  // }

  // next();

  const jwt = req.session?.member?.jwt;
  console.log(jwt);

  if (!jwt || req.session?.isChanged) {
    throw new NotAuthorisedError('Token not provided');
  }

  next();
};
