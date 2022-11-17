import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ogs from 'open-graph-scraper';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess } from '../../helper/SuccessHandler';
import { Blog } from './utils/types';

export class DAOBlogController {
    createBlog = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const blog: Blog = req.body.blog;

            const options = { url: blog.link };
            const scrapperInfo = await ogs(options);

            // console.log(scrapperInfo.result);

            blog.metadata = scrapperInfo.result;

            const result = await axios.post(`${process.env.SERVICE_DAO}/blog/create`, {
                blog,
            });
            next(new CreateSuccess(result, 'BLOG'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a blog'));
        }
    };

    listBlogForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/blog/list/${daoId}`);
            next(new FetchSuccess(result, 'BLOG'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a blog'));
        }
    };

    deleteBlog = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const blogId = req.params.blogId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/blog/delete/${blogId}`);
            next(new DeleteSuccess(result, 'BLOG'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting a blog'));
        }
    };
}
