import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { NotAuthorisedError } from '../errors/authError';

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  // const jwt = req.cookies.jwt;

  // if (!jwt) {
  //   throw new NotAuthorisedError('Token not provided');
  // }

  // next();

  // const jwt = req.session?.member?.jwt;
  // console.log(jwt);

  // if (!jwt || req.session?.isChanged) {
  //   throw new NotAuthorisedError('Token not provided');
  // }

  // next();

  // let jwt = req.headers['x-auth-token'] || req.headers.authorization || req.body.jwt;

  // if (!jwt) {
  //   throw new NotAuthorisedError('Token not provided');
  // }

  // if (jwt.startsWith('Bearer ')) {
  //   jwt = jwt.slice(7, jwt.length);

  //   if (!jwt || jwt === '') {
  //     throw new NotAuthorisedError('Token not provided');
  //   }
  // }

  next();
};
