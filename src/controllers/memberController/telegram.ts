import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import {
    AddSuccess,
    CreateSuccess,
    DeleteSuccess,
    FetchSuccess,
    UpdateSuccess,
} from '../../lib/helper/Responsehandler';

export class TelegramController {
    addTelegramForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const telegram = req.body.telegram;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/telegram/add`, {
                telegram
            });
            new AddSuccess(res, 'TELEGRAM', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while Adding Telegram'));
        }
    };

    addOrUpdateGeneratedTelegramId = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_id = req.body.memberId;
            const generated_telegram_id = req.body.generatedTelegramId;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/telegram/update/generated_id`, {
                member_id,
                generated_telegram_id
            });
            new UpdateSuccess(res, 'TELEGRAM GENERATED ID', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while Adding Telegram'));
        }
    };

    DeleteTelegramForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.delete(`${process.env.SERVICE_MEMBER}/telegram/delete/${memberId}`);
            new DeleteSuccess(res, 'TELEGRAM', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while Adding Telegram'));
        }
    }
}
