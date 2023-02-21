import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { Comment } from './utils/types';

export class CommentsController {
    createComment = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const comment: Comment = req.body.comment;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/comment/create`, {
                comment: comment,
            });

            return new CreateSuccess(res, 'Comment', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating comment'));
        }
    };

    listComment = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { linkId } = req.params;

            const result = await axios.get(`${process.env.SERVICE_PROJECT}/comment/list/${linkId}`);

            return new FetchSuccess(res, 'Comment List', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while listing comment'));
        }
    };

    updateComment = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const comment: Comment = req.body.comment;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/comment/update`, {
                comment: comment,
            });

            return new UpdateSuccess(res, 'Comment', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating comment'));
        }
    };

    deleteComment = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { commentId } = req.params;

            const result = await axios.delete(`${process.env.SERVICE_PROJECT}/comment/delete/${commentId}`);

            return new DeleteSuccess(res, 'Comment', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting comment'));
        }
    };
}
