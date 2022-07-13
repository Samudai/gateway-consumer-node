import {Response, Request, NextFunction} from 'express';
import axios from 'axios';
import { TaskStatus } from '../utils/enums';

export const taskReviewAuth = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { taskId } = req.params;
    
        const result = await axios.get(`${process.env.SERVICE_PROJECT}/task/${taskId}`);
        const { status } = result.data;
        if (status === TaskStatus.inReview ) {
        next();
        } else {
        res.status(401).send({ message: 'Unauthorized', error: 'Task is not in review' });
        }
    } catch (err: any) {
        if (err.response) {
        return res
            .status(err.response.status)
            .send({ message: 'Something went wrong while checking task review auth', error: err.response.data });
        } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
 }


