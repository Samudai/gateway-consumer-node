import timeout from 'connect-timeout';
import { Request, Response, NextFunction } from 'express';

export const timeoutHandler = (req: Request, res: Response, next: NextFunction) => {
    if (!req.timedout) next();
};
