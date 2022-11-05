import axios from 'axios';
import { Request, Response } from 'express';
import ogs from 'open-graph-scraper';
import { Blog } from './utils/types';

export class DAOBlogController {
    createBlog = async (req: Request, res: Response) => {
        try {
            const blog: Blog = req.body.blog;

            const options = { url: blog.link };
            const scrapperInfo = await ogs(options);

            // console.log(scrapperInfo.result);

            blog.metadata = scrapperInfo.result;

            const result = await axios.post(`${process.env.SERVICE_DAO}/blog/create`, {
                blog,
            });
            return res.status(201).send({
                message: 'Blog created successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while creating a blog', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    listBlogForDAO = async (req: Request, res: Response) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/blog/list/${daoId}`);
            return res.status(200).send({
                message: 'blog fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching a blog', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    deleteBlog = async (req: Request, res: Response) => {
        try {
            const blogId = req.params.blogId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/blog/delete/${blogId}`);
            return res.status(200).send({
                message: 'blog deleted successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while deleting a blog', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
