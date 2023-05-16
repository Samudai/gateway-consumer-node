import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { FetchSuccess } from '../../lib/helper/Responsehandler';

export class MostViewedController {
    mostViewedDao = async (req: Request, res: Response, next: NextFunction) => {
        try{
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/engagement/mostviewed/dao`)
            new FetchSuccess(res, 'Most Viewed DAO', result);
        }
        catch(err: any) {
            next(new ErrorException(err, 'Error while fetching Most Viewed DAO'));
        }   
    }

    mostViewedContributor = async (req: Request, res: Response, next: NextFunction) => {
        try{
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/engagement/mostviewed/contributor`)
            new FetchSuccess(res, 'Most Viewed Contributor', result);
        }
        catch(err: any) {
            next(new ErrorException(err, 'Error while fetching Most Viewed Contributor'));
        }   
    }
}
