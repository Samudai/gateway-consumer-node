import { Request, Response, NextFunction } from 'express';
import CryptoJS from 'crypto-js';

const secretKey = 'jaisamudaisecret'; // replace with your secret key, store it in .env in production

export function aesDecryptRequest(req: Request, res: Response, next: NextFunction) {
    if (req.body && req.body.encryptedData) {
        try {
            const bytes = CryptoJS.AES.decrypt(req.body.encryptedData, secretKey);
            req.body = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
        } catch (error) {
            return next(new Error('Invalid encrypted data'));
        }
    }
    next();
}
