import axios from 'axios';
import { Request, Response } from 'express';

export class TwitterController {
  verifyTwitterUser = async (req: Request, res: Response) => {
    try {
      const result = await axios.post(`${process.env.SERVICE_TWITTER}/twitter/verify`, {
        userName: req.body.username,
        message: req.body.message,
        account: req.body.account,
      });
      res.status(201).send({ message: 'Twitter user verified successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while verifying a twitter user', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  addFeaturedTweet = async (req: Request, res: Response) => {
    try {
      const result = await axios.post(`${process.env.SERVICE_TWITTER}/twitter/add/featured`, {
        tweetId: req.body.tweetId,
        memberId: req.body.memberId,
      });
      res.status(201).send({ message: 'Tweet added to featured successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while adding a tweet to featured', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getFeaturedTweet = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_TWITTER}/twitter/get/featured/${req.body.memberId}`);
      res.status(201).send({ message: 'Tweet found', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while getting a tweet from featured', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };
}
