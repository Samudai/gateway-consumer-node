import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess } from '../../lib/helper/Responsehandler';

export class MemberReviewController {
    /**
     * POST /api/member/review/create
     * @summary createReview
     * @tags member
     * @security BasicAuth
     * @param {string} request.body.required - createReview type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createReview = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const review = req.body.review;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/reviews/create`, {
                review: review,
            });
            return new CreateSuccess(res, 'REVIEW', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a review'));
        }
    };

    /**
     * GET /api/member/review/get/{memberId}
     * @summary listReview
     * @tags member
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    listReview = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/reviews/list/${memberId}`);
            return new FetchSuccess(res, 'REVIEW', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a review'));
        }
    };

    /**
     * GET /api/member/review/get/{reviewerId}
     * @summary listByReviewerId
     * @tags member
     * @security BasicAuth
     * @param {string} reviewerId.path - Enter a reviewerId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    listByReviewerId = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const reviewerId = req.params.reviewerId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/reviews/listbyreviewerid/${reviewerId}`);
            return new FetchSuccess(res, 'REVIEW', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a review'));
        }
    };

    /**
     * DELETE /api/member/review/delete/{reviewId}
     * @summary deleteReview
     * @tags member
     * @security BasicAuth
     * @param {string} reviewerId.path - Enter a reviewerId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteReview = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const reviewId = req.params.reviewId;
            const result = await axios.delete(`${process.env.SERVICE_MEMBER}/reviews/delete/${reviewId}`);
            return new DeleteSuccess(res, 'REVIEW', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a review'));
        }
    };
}
