import axios from 'axios';
import { Request, Response } from 'express';
import { Comment } from './utils/types';

export class CommentsController {
    createComment = async (req: Request, res: Response) => {
        try {
            const comment: Comment = req.body.comment;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/comment/create`, {
                comment: comment,
            });

            res.status(201).send({ message: 'Comment Created Successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while creating comment', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    listComment = async (req: Request, res: Response) => {
        try {
            const { linkId } = req.params;

            const result = await axios.get(`${process.env.SERVICE_PROJECT}/comment/list/${linkId}`);

            res.status(201).send({ message: 'Comment List Successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while listing comment', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateComment = async (req: Request, res: Response) => {
        try {
            const comment: Comment = req.body.comment;

            const result = await axios.post(`${process.env.SERVICE_PROJECT}/comment/update`, {
                comment: comment,
            });

            res.status(201).send({ message: 'Comment Updated Successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating comment', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    deleteComment = async (req: Request, res: Response) => {
        try {
            const { commentId } = req.params;

            const result = await axios.delete(`${process.env.SERVICE_PROJECT}/comment/delete/${commentId}`);

            res.status(201).send({ message: 'Comment Deleted Successfully', data: result.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while deleting comment', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
