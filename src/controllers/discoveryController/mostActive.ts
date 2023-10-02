import { MostActiveResponse } from '@samudai_xyz/gateway-consumer-types';
import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { FetchSuccess } from '../../lib/helper/Responsehandler';
import { MostActiveResponseSchema } from './schemas/discoverySchema';

export class MostActiveController {
    mostActiveDao = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/engagement/mostactive/dao`);
            const mostActiveDAO: MostActiveResponse = result.data;

            // Validate the response
            const { error, value } = MostActiveResponseSchema.validate(mostActiveDAO);
            if (error) {
                throw new Error(`Validation error: ${error.details.map((x) => x.message).join(', ')}`);
            }

            new FetchSuccess(res, 'Most Active DAO', value);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while fetching Most Active DAO'));
        }
    };

    mostActiveContributor = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/engagement/mostactive/contributor`);
            const mostActiveContributor: MostActiveResponse = result.data;

            // Validate the response
            const { error, value } = MostActiveResponseSchema.validate(mostActiveContributor);
            if (error) {
                throw new Error(`Validation error: ${error.details.map((x) => x.message).join(', ')}`);
            }

            new FetchSuccess(res, 'Most Active Contributor', value);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while fetching Most Active Contributor'));
        }
    };
}
