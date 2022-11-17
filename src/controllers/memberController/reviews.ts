import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess } from '../../helper/SuccessHandler';

export class MemberReviewController {
    createReview = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const review = req.body.review;
            const result = await axios.post(`${process.env.SERVICE_MEMBER}/reviews/create`, {
                review: review,
            });
            next(new CreateSuccess(result, 'REVIEW'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a review'));
        }
    };

    listReview = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/reviews/list/${memberId}`);
            next(new FetchSuccess(result, 'REVIEW'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a review'));
        }
    };

    listByReviewerId = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const reviewerId = req.params.reviewerId;
            const result = await axios.get(`${process.env.SERVICE_MEMBER}/reviews/listbyreviewerid/${reviewerId}`);
            next(new FetchSuccess(result, 'REVIEW'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a review'));
        }
    };

    deleteReview = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const reviewId = req.params.reviewId;
            const result = await axios.delete(`${process.env.SERVICE_MEMBER}/reviews/delete/${reviewId}`);
            next(new DeleteSuccess(result, 'REVIEW'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting a review'));
        }
    };
}
