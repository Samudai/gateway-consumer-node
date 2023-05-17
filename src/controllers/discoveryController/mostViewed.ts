import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { FetchSuccess } from '../../lib/helper/Responsehandler';
import { MostViewedResponse } from './utils/types';

export class MostViewedController {
    mostViewedDao = async (req: Request, res: Response, next: NextFunction) => {
        try{
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/engagement/mostviewed/dao`)
            const mostViewedContributor : MostViewedResponse = result.data;

            new FetchSuccess(res, 'Most Viewed DAO', mostViewedContributor);
        }
        catch(err: any) {
            next(new ErrorException(err, 'Error while fetching Most Viewed DAO'));
        }   
    }

    mostViewedContributor = async (req: Request, res: Response, next: NextFunction) => {
        try{
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/engagement/mostviewed/contributor`)
            const mostViewedDao : MostViewedResponse = result.data;

            new FetchSuccess(res, 'Most Viewed Contributor', mostViewedDao);
        }
        catch(err: any) {
            next(new ErrorException(err, 'Error while fetching Most Viewed Contributor'));
        }   
    }
}
