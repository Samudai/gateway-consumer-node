import crypto from 'crypto';
import { Request, Response, NextFunction } from 'express';
import ErrorException from '../errors/exceptionHandlerHelper';

export function hmacsha256(req: Request, res: Response, next: NextFunction) {
    const secret = 'jaisamudaisecret'; // replace with your secret key
    let message: string;

    if (req.method === 'POST') {
        message = JSON.stringify(req.body);
    } else {
        message = req.originalUrl;
    }

    const hash = crypto.createHmac('sha256', secret).update(message).digest('hex');
    // console.log('X-Hmac-Sha256 Header: ', req.headers['x-hmac-sha256']);
    // console.log('Hash: ', hash);
    if (req.headers['x-hmac-sha256'] != hash) {
        return next(new ErrorException(Error('Invalid HMAC SHA256'), 'Error while deleting a blog'));
    }
    next();
}
