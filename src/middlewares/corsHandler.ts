import { NextFunction, Request, Response } from 'express';

var _ = require('underscore');
const allowedOrigins = [
  'http://dev.samudai.xyz',
  'https://dev.samudai.xyz',
  'http://localhost:3001',
  'http://localhost:3000',
  'http://stage.samudai.xyz',
  'https://stage.samudai.xyz',
  'http://app.samudai.xyz',
  'https://app.samudai.xyz',
];

export const corsHandler = (req: Request, res: Response, next: NextFunction) => {
    let origin = req.headers.origin;
    if (origin && _.contains(allowedOrigins, origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin);
    }
    res.header('Access-Control-Allow-Headers', "Accept, Request-Token, Access-Token, Device-Token, Content-Type, Content-Length, Accept-Encoding, X-CSRF-Token, Authorization");
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS, PATCH');
    res.header('Access-Control-Allow-Credentials', 'true');
    next();
}
    
