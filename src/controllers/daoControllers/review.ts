import axios from 'axios';
import { Request, Response } from 'express';
import { Review } from './utils/types';

export class DAOReviewController {
    createReview = async (req: Request, res: Response) => {
        try {
            const review: Review = req.body.review;
            const result = await axios.post(`${process.env.SERVICE_DAO}/reviews/create`, {
                review,
            });
            return res.status(201).send({
                message: 'review created successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while creating a review', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    listReviewForDAO = async (req: Request, res: Response) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/reviews/list/${daoId}`);
            return res.status(200).send({
                message: 'review fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            console.log(err);
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching a review', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    deleteReview = async (req: Request, res: Response) => {
        try {
            const reviewId = req.params.reviewId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/reviews/delete/${reviewId}`);
            return res.status(200).send({
                message: 'review deleted successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while deleting a review', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
