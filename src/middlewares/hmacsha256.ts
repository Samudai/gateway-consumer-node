// gateway/src/middleware/hmacsha256.ts

import crypto from 'crypto';
import { Request, Response, NextFunction } from 'express';

export function hmacsha256(req: Request, res: Response, next: NextFunction) {
    const secret = 'jaisamudaisecret'; // replace with your secret key
    const message = JSON.stringify(req.body);
    const hash = crypto.createHmac('sha256', secret).update(message).digest('hex');

    req.headers['X-Hmac-Sha256'] = hash;
    next();
}
