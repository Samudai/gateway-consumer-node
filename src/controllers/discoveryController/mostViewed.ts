import { MostViewedResponse } from '@samudai_xyz/gateway-consumer-types';
import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { FetchSuccess } from '../../lib/helper/Responsehandler';
import { MostViewedResponseSchema } from './schemas/discoverySchema';

export class MostViewedController {
    mostViewedDao = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/engagement/mostviewed/dao`);
            const mostViewedDAO: MostViewedResponse = result.data;

            // Validate the response
            const { error, value } = MostViewedResponseSchema.validate(mostViewedDAO);
            if (error) {
                throw new Error(`Validation error: ${error.details.map((x) => x.message).join(', ')}`);
            }

            new FetchSuccess(res, 'Most Viewed DAO', value);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while fetching Most Viewed DAO'));
        }
    };

    mostViewedContributor = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/engagement/mostviewed/contributor`);
            const mostViewedContributor: MostViewedResponse = result.data;

            // Validate the response
            const { error, value } = MostViewedResponseSchema.validate(mostViewedContributor);
            if (error) {
                throw new Error(`Validation error: ${error.details.map((x) => x.message).join(', ')}`);
            }

            new FetchSuccess(res, 'Most Viewed Contributor', value);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while fetching Most Viewed Contributor'));
        }
    };
}
