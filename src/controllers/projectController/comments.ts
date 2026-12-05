import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { Comment } from './utils/types';

export class CommentsController {
    /**
     * POST /api/comment/create
     * @summary createComment
     * @tags comment
     * @security BasicAuth
     * @param {Comment} request.body.required - Comment type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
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

    /**
     * GET /api/comment/list/{linkId}
     * @summary listComment
     * @tags comment
     * @security BasicAuth
     * @param {string} linkId.path - Enter a linkId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    listComment = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { linkId } = req.params;

            const result = await axios.get(`${process.env.SERVICE_PROJECT}/comment/list/${linkId}`);

            return new FetchSuccess(res, 'Comment List', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while listing comment'));
        }
    };

    /**
     * POST /api/comment/update
     * @summary updateComment
     * @tags comment
     * @security BasicAuth
     * @param {Comment} request.body.required - Comment type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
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

    /**
     * DELETE /api/comment/delete/{commentId}
     * @summary deleteComment
     * @tags comment
     * @security BasicAuth
     * @param {string} commentId.path - Enter a commentId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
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
