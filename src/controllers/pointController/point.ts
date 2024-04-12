import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess } from '../../lib/helper/Responsehandler';

export class PointController {
    addPoint = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoProfile = req.body.daoProfile;
            const result = await axios.post(`${process.env.SERVICE_DAO}/point/create`, {
                dao: daoProfile,
            });

            new CreateSuccess(res, 'POINT SYSTEM', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while creating Point System'));
        }
    };
}
