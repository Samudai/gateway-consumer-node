import { Response, Request, NextFunction } from 'express';
import { CustomError } from '../errors/customError';
import { Success } from '../helper/SuccessHandler';
import { HttpException } from '../helper/exceptionHandlerHelper';

export const errorHandler = (error: Error, req: Request, res: Response, next: NextFunction) => {
    if (error instanceof CustomError) {
        return res.status(error.statusCode).json({
            errors: error.serializeErrors(),
        });
    }
    if (error instanceof Success) {
        return res.status(error.status).json({
            message: error.message,
            data: error.data,
        });
    }

    if (error instanceof HttpException) {
        return res.status(error.status).json({
            message: error.message,
            error: error.error,
        });
    }

    console.log(error);

    return res.status(500).json({
        message: error.message,
        // field: 'internal',
        // errors: [{ message: 'Something went wrong' }]
    });
};
