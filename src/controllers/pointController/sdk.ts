import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';

export class PointSDKController {
    addSdk = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const sdk = req.body.sdk;
            const result = await axios.post(`${process.env.SERVICE_POINT}/sdk/add`, {
                sdk,
            });
            new CreateSuccess(res, 'SDK', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while creating SDK'));
        }
    };
    updateSdk = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const sdk = req.body.sdk;
            const result = await axios.post(`${process.env.SERVICE_POINT}/sdk/update`, {
                sdk,
            });
            new UpdateSuccess(res, 'Updated SDK', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while updating SDK'));
        }
    };
    getSdkByMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_POINT}/sdk/getByMember/${memberId}`);
            new FetchSuccess(res, 'SDK', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while fetching SDK'));
        }
    };
}
