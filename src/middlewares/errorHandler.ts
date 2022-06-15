import { Response, Request, NextFunction } from 'express';
import {CustomError} from "../errors/customError"


export const errorHandler = (error: Error, req: Request, res: Response, next: NextFunction) => {
    if (error instanceof CustomError) {
        return res.status(error.statusCode).json({
        errors: error.serializeErrors()
        });
    }
    
    console.log(error);
    return res.status(500).json({
        message: error.message,
        // field: 'internal',
        // errors: [{ message: 'Something went wrong' }]
    });
}