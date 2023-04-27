import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { FetchSuccess } from '../../lib/helper/Responsehandler';

export class MostActiveController {
    mostActiveDao = async (req: Request, res: Response, next: NextFunction) => {
        try{
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/engagement/mostactive/dao`)
            new FetchSuccess(res, 'Most Active DAO', result);
        }
        catch(err: any) {
            next(new ErrorException(err, 'Error while fetching Most Active DAO'));
        }   
    }

    mostActiveContributor = async (req: Request, res: Response, next: NextFunction) => {
        try{
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/engagement/mostactive/contributor`)
            new FetchSuccess(res, 'Most Active Contributor', result);
        }
        catch(err: any) {
            next(new ErrorException(err, 'Error while fetching Most Active Contributor'));
        }   
    }
}