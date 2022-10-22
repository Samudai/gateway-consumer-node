import axios from 'axios';
import { Request, Response } from 'express';
import { TwitterResponse } from './utils/types';

export class TwitterController {
    verifyTwitterUser = async (req: Request, res: Response) => {
        try {
            const result = await axios.post(`${process.env.SERVICE_TWITTER}/twitter/verify`, {
                username: req.body.username,
                id: req.body.linkId,
                address: req.body.address,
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
                linkId: req.body.linkId,
            });

            const tweetData = result.data.tweet;
            const tweet: TwitterResponse = {
                id: tweetData.includes.users[0].username,
                name: tweetData.includes.users[0].name,
                img: tweetData.includes.users[0].profile_image_url,
                text: tweetData.data.text,
                links: [],
                date: tweetData.data.created_at,
                verified: false,
                comments: tweetData.data.public_metrics.reply_count,
                shared: tweetData.data.public_metrics.retweet_count,
                likes: tweetData.data.public_metrics.like_count,
            };
            if (tweetData.data.entities && tweetData.data.entities.urls.length > 0) {
                tweetData.data.entities.urls.forEach((url: any) => {
                    tweet.links.push(url.expanded_url);
                });
            } else {
                tweet.links = [];
            }
            res.status(201).send({ message: 'Tweet added to featured successfully', data: tweet });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while adding a tweet to featured',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getFeaturedTweet = async (req: Request, res: Response) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_TWITTER}/twitter/get/featured/${req.params.linkId}`);

            const tweetsData = result.data.data;

            console.log(tweetsData);
            //let tweets: TwitterResponse[] = [];

            // if (tweetsData) {
            //     tweetsData.forEach((tweetData: any) => {
            //         const tweet: TwitterResponse = {
            //             id: tweetData.includes.users[0].username,
            //             name: tweetData.includes.users[0].name,
            //             img: tweetData.includes.users[0].profile_image_url,
            //             text: tweetData.data.text,
            //             links: [],
            //             date: tweetData.data.created_at,
            //             verified: false,
            //             comments: tweetData.data.public_metrics.reply_count,
            //             shared: tweetData.data.public_metrics.retweet_count,
            //             likes: tweetData.data.public_metrics.like_count,
            //         };
            //         if (tweetData.data.entities && tweetData.data.entities.urls.length > 0) {
            //             tweetData.data.entities.urls.forEach((url: any) => {
            //                 tweet.links.push(url.expanded_url);
            //             });
            //         } else {
            //             tweet.links = [];
            //         }
            //         tweets.push(tweet);
            //     });
            // } else {
            //     tweets = [];
            // }

            if (tweetsData) {
                res.status(201).send({ message: 'Tweet found', data: tweetsData });
            } else {
                res.status(201).send({ message: 'Tweet not found', data: [] });
            }
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while getting a tweet from featured',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateFeaturedTweet = async (req: Request, res: Response) => {
        try {
            const result = await axios.put(`${process.env.SERVICE_TWITTER}/twitter/update/featured`, {
                tweetId: req.body.tweetId,
                linkId: req.body.linkId,
            });

            const tweetData = result.data.tweet;
            const tweet: TwitterResponse = {
                id: tweetData.includes.users[0].username,
                name: tweetData.includes.users[0].name,
                img: tweetData.includes.users[0].profile_image_url,
                text: tweetData.data.text,
                links: [],
                date: tweetData.data.created_at,
                verified: false,
                comments: tweetData.data.public_metrics.reply_count,
                shared: tweetData.data.public_metrics.retweet_count,
                likes: tweetData.data.public_metrics.like_count,
            };
            if (tweetData.data.entities && tweetData.data.entities.urls.length > 0) {
                tweetData.data.entities.urls.forEach((url: any) => {
                    tweet.links.push(url.expanded_url);
                });
            } else {
                tweet.links = [];
            }
            res.status(201).send({ message: 'Tweet updated successfully', data: tweet });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while updating a tweet from featured',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
