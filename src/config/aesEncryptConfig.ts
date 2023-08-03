import { Request, Response, NextFunction } from 'express';
import CryptoJS from 'crypto-js';

const secretKey = 'jaisamudaisecret'; // replace with your own secret key, keep it safe

export function aesEncryptResponse(req: Request, res: Response, next: NextFunction) {
    if (res.locals && res.locals.data) {
        const jsonData = JSON.stringify(res.locals.data);
        const encryptedText = CryptoJS.AES.encrypt(jsonData, secretKey, {}).toString();
        res.locals.dataToSend = JSON.stringify({ encryptedData: encryptedText });
    }
    next();
}

export function sendResponse(req: Request, res: Response) {
    const dataToSend = res.locals?.dataToSend || {};
    res.json(dataToSend);
}
