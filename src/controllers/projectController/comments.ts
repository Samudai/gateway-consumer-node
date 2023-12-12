import { Comment } from '@samudai_xyz/gateway-consumer-types';
import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import { redis } from '../../config/redisConfig';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';

const TTL = 20; // Time to Live in seconds

export class CommentsController {
    createComment = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const comment: Comment = req.body.comment;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/comment/create`, {
                comment: comment,
            });

            // Add to cache with TTL
            await redis.setex(`comment${comment.id}`, TTL, JSON.stringify(result.data));

            new CreateSuccess(res, 'Comment', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while creating comment'));
        }
    };

    listComment = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { linkId } = req.params;

            // Check if comments data is in cache
            const cachedCommentsData = await redis.get(`comments${linkId}`);
            let result;
            if (cachedCommentsData) {
                // Parse the cached data
                result = JSON.parse(cachedCommentsData);
                // Refresh the TTL
                await redis.expire(`comments${linkId}`, TTL);
            } else {
                // If not in cache, fetch from DB and add to cache
                result = await axios.get(`${process.env.SERVICE_PROJECT}/comment/list/${linkId}`);
                // Add to cache with TTL
                await redis.setex(`comments${linkId}`, TTL, JSON.stringify(result.data));
            }

            new FetchSuccess(res, 'Comment List', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while listing comment'));
        }
    };

    updateComment = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const comment: Comment = req.body.comment;

            try {
                // Update DB
                const result = await axios.post(`${process.env.SERVICE_PROJECT}/comment/update`, {
                    comment: comment,
                });

                // Update cache
                await redis.setex(`comment${comment.id}`, TTL, JSON.stringify(result.data));

                new UpdateSuccess(res, 'Comment', result);
            } catch (err) {
                // If DB write fails, remove from cache
                await redis.del(`comment${comment.id}`);
                throw err; // Re-throw the error to be handled by the outer catch block
            }
        } catch (err: any) {
            next(new ErrorException(err, 'Error while updating comment'));
        }
    };

    deleteComment = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { commentId } = req.params;

            // Delete from DB
            const result = await axios.delete(`${process.env.SERVICE_PROJECT}/comment/delete/${commentId}`);

            // Delete from cache
            await redis.del(`comment${commentId}`);

            new DeleteSuccess(res, 'Comment', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while deleting comment'));
        }
    };
}
