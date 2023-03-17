import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ogs from 'open-graph-scraper';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess } from '../../lib/helper/Responsehandler';
import { Blog } from './utils/types';

export class DAOBlogController {
    /**
     * POST /api/dao/blog/create
     * @summary createBlog
     * @tags dao
     * @security BasicAuth
     * @param {Blog} request.body.required - Blog type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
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
            return new CreateSuccess(res, 'Blog', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a blog'));
        }
    };

    /**
     * GET /api/dao/blog/get/{daoId}
     * @summary listBlogForDAO
     * @tags dao
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    listBlogForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/blog/list/${daoId}`);
            return new FetchSuccess(res, 'Blog list', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a blog'));
        }
    };

    /**
     * DELETE /api/dao/blog/delete/{blogId}
     * @summary deleteBlog
     * @tags dao
     * @security BasicAuth
     * @param {string} blogId.path - Enter a blogId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteBlog = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const blogId = req.params.blogId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/blog/delete/${blogId}`);
            return new DeleteSuccess(res, 'Blog', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a blog'));
        }
    };
}
