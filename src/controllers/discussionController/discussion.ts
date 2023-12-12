import {
    BulkParticipantRequest,
    Discussion,
    Message,
    Participant,
    UpdateBookmark,
} from '@samudai_xyz/gateway-consumer-types';
import axios from 'axios';
import { Request, Response } from 'express';
import { redis } from '../../config/redisConfig';

const TTL = 900;
export class DiscussionController {
    create = async (req: Request, res: Response) => {
        try {
            const discussion: Discussion = req.body.discussion;
            const participants: string[] = req.body.participants;

            // Create the discussion
            const response = await axios.post(`${process.env.SERVICE_DISCUSSION}/discussion/create`, {
                discussion,
            });

            const discussionId: string = response.data.discussion_id;

            // Store the discussion data in Redis with a TTL
            await redis.setex(`discussion:${discussionId}`, TTL, JSON.stringify(response.data));

            const participantList: Participant[] = participants.map((participant: string) => {
                return {
                    id: 0,
                    discussion_id: discussionId,
                    member_id: participant,
                };
            });
            participantList.push({
                id: 0,
                discussion_id: discussionId,
                member_id: discussion.created_by!,
            });

            // Create the participants
            const participantResp = await axios.post(`${process.env.SERVICE_DISCUSSION}/participant/addbulk`, {
                participants: participantList,
            });

            return res.status(200).send({
                message: 'Discussion created successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                // If DB write fails, remove the cache entry
                await redis.del(`discussion:${req.body.discussion.discussion_id}`);
                return res.status(400).send({
                    message: 'Discussion creation failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from discussion',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    update = async (req: Request, res: Response) => {
        try {
            const discussion: Discussion = req.body.discussion;
            const response = await axios.post(`${process.env.SERVICE_DISCUSSION}/discussion/update`, {
                discussion,
            });

            // Invalidate the cache for this discussion
            await redis.del(`discussion:${discussion.discussion_id}`);

            return res.status(200).send({
                message: 'Discussion updated successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Discussion update failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from discussion',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    updateBookmark = async (req: Request, res: Response) => {
        try {
            const discussion: UpdateBookmark = req.body.discussion;
            const response = await axios.post(`${process.env.SERVICE_DISCUSSION}/discussion/updatebookmark`, {
                discussion,
            });

            // Invalidate the cache for this discussion
            await redis.del(`discussion:${discussion.discussion_id}`);

            return res.status(200).send({
                message: 'Discussion bookmarked successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Discussion bookmarked failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from discussion',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    updateView = async (req: Request, res: Response) => {
        try {
            const discussion_id: string = req.params.discussionId;
            const response = await axios.get(
                `${process.env.SERVICE_DISCUSSION}/discussion/updateview/${discussion_id}`
            );

            // If the view update was successful, remove the corresponding cache entry
            await redis.del(`discussion:${discussion_id}`);

            return res.status(200).send({
                message: 'Discussion view added successfully',
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Discussion view add failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from discussion',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    close = async (req: Request, res: Response) => {
        try {
            const discussion_id: string = req.body.discussion_id;
            const closed: boolean = req.body.closed;
            const updated_by: string = req.body.updated_by;
            const response = await axios.post(`${process.env.SERVICE_DISCUSSION}/discussion/close`, {
                discussion_id,
                closed,
                updated_by,
            });

            // If the discussion was closed successfully, remove the corresponding cache entry
            await redis.del(`discussion:${discussion_id}`);

            return res.status(200).send({
                message: 'Discussion closed successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Discussion close failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from discussion',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    getDiscussionById = async (req: Request, res: Response) => {
        try {
            const discussion_id: string = req.params.discussionId;
            const key = `discussion:${discussion_id}`;

            // Try to get the discussion from Redis
            const cachedDiscussion = await redis.get(key);
            let discussion = cachedDiscussion ? JSON.parse(cachedDiscussion) : null;

            if (!discussion) {
                const response = await axios.get(`${process.env.SERVICE_DISCUSSION}/discussion/${discussion_id}`);
                discussion = response.data;
                // Store the discussion in Redis for future requests
                await redis.setex(key, TTL, JSON.stringify(discussion));
            }

            return res.status(200).send({
                message: 'Discussion fetched successfully',
                data: discussion,
            });
        } catch (err: any) {
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del(`discussion:${req.params.discussionId}`);
                return res.status(400).send({
                    message: 'Discussion fetch failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from discussion',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    getTagsForDAO = async (req: Request, res: Response) => {
        try {
            const dao_id: string = req.params.daoId;
            const key = `tagsForDAO:${dao_id}`;

            // Try to get the tags from Redis
            const cachedTags = await redis.get(key);
            let tags = cachedTags ? JSON.parse(cachedTags) : null;

            if (!tags) {
                const response = await axios.get(`${process.env.SERVICE_DISCUSSION}/discussion/gettags/${dao_id}`);
                tags = response.data;
                // Store the tags in Redis for future requests
                await redis.setex(key, TTL, JSON.stringify(tags));
            }

            return res.status(200).send({
                message: 'Tags fetched successfully',
                data: tags,
            });
        } catch (err: any) {
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del(`tagsForDAO:${req.params.daoId}`);
                return res.status(400).send({
                    message: 'Tags fetch failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from discussion',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    getDiscussionByDAO = async (req: Request, res: Response) => {
        try {
            const daoId: string = req.params.daoId;
            const empty: boolean = req.query.empty?.toString() === 'true';
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 10;
            const offset = (parseInt(page) - 1) * limit;
            const key = `discussion:${daoId}:${empty}:${page}`;

            // Try to get the discussions from Redis
            const cachedDiscussions = await redis.get(key);
            let discussions = cachedDiscussions ? JSON.parse(cachedDiscussions) : null;

            if (!discussions) {
                const discussionResult = await axios.post(
                    `${process.env.SERVICE_DISCUSSION}/discussion/bydao/${daoId}`,
                    {
                        empty: empty,
                        offset: offset,
                        limit: limit,
                    }
                );

                discussions = discussionResult.data === null ? [] : discussionResult.data;

                // Store the discussions in Redis for future requests
                await redis.setex(key, TTL, JSON.stringify(discussions));
            }

            return res.status(200).send({
                message: 'Discussion fetched successfully',
                data: discussions,
            });
        } catch (err: any) {
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del(
                    `discussion:${req.params.daoId}:${req.query.empty?.toString() === 'true'}:${req.query.page}`
                );
                return res.status(400).send({
                    message: 'Discussion fetch failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from discussion',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    getDiscussionByProposal = async (req: Request, res: Response) => {
        try {
            const proposalId: string = req.params.proposalId;
            const key = `discussion:${proposalId}`;

            // Try to get the discussions from Redis
            const cachedDiscussions = await redis.get(key);
            let discussions = cachedDiscussions ? JSON.parse(cachedDiscussions) : null;

            if (!discussions) {
                const discussionResult = await axios.get(
                    `${process.env.SERVICE_DISCUSSION}/discussion/byproposal/${proposalId}`
                );

                discussions = discussionResult.data;

                // Store the discussions in Redis for future requests
                await redis.setex(key, TTL, JSON.stringify(discussions));
            }

            return res.status(200).send({
                message: 'Discussion fetched successfully',
                data: discussions,
            });
        } catch (err: any) {
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del(`discussion:${req.params.proposalId}`);
                return res.status(400).send({
                    message: 'Discussion fetch failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from discussion',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    getDiscussionForMember = async (req: Request, res: Response) => {
        try {
            const memberId: string = req.params.memberId;
            const daoId: string = req.params.daoId ? req.params.daoId : '';
            const key = `discussion:${memberId}:${daoId}`;

            // Try to get the discussions from Redis
            const cachedDiscussion = await redis.get(key);
            let discussionResponses = cachedDiscussion ? JSON.parse(cachedDiscussion) : null;

            if (!discussionResponses) {
                const discussionResult = await axios.post(`${process.env.SERVICE_DISCUSSION}/discussion/formember`, {
                    dao_id: daoId,
                    member_id: memberId,
                });

                discussionResponses = discussionResult.data === null ? [] : discussionResult.data;

                // Store the result in Redis for future requests
                await redis.setex(key, TTL, JSON.stringify(discussionResponses));
            }

            return res.status(200).send({
                message: 'Discussion fetched successfully',
                data: discussionResponses,
            });
        } catch (err: any) {
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del(`discussion:${req.params.memberId}:${req.params.daoId}`);
                return res.status(400).send({
                    message: 'Discussion fetch failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from discussion',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    createMessage = async (req: Request, res: Response) => {
        try {
            const message: Message = req.body.message;
            const response = await axios.post(`${process.env.SERVICE_DISCUSSION}/message/create`, {
                message,
            });

            // Store the message data in Redis with a TTL
            await redis.setex(`message:${response.data.message_id}`, TTL, JSON.stringify(response.data));

            return res.status(200).send({
                message: 'Message created successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                // If DB write fails, remove the cache entry
                await redis.del(`message:${req.body.message.message_id}`);
                return res.status(400).send({
                    message: 'Message creation failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from discussion',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    updateMessageContent = async (req: Request, res: Response) => {
        try {
            const message_id = req.body.messageId;
            const content = req.body.content;
            const response = await axios.post(`${process.env.SERVICE_DISCUSSION}/message/update/content`, {
                message_id,
                content,
            });

            // Update the message data in Redis
            await redis.setex(`message:${message_id}`, TTL, JSON.stringify(response.data));

            return res.status(200).send({
                message: 'Message updated successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                // If DB write fails, remove the cache entry
                await redis.del(`message:${req.body.messageId}`);
                return res.status(400).send({
                    message: 'Message Updation failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while updating message content',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    deleteMessageContent = async (req: Request, res: Response) => {
        try {
            const message_id: string = req.params.messageId;
            const cacheKey = `message:${message_id}`;

            // Delete the message content from Database
            const result = await axios.delete(`${process.env.SERVICE_DISCUSSION}/message/delete/${message_id}`);

            // If DB delete is successful, delete the message from Redis cache
            await redis.del(cacheKey);

            return res.status(200).send({
                message: 'Message Deleted successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Message Deletion failed!',
                    error: err.response.data,
                });
            } else {
                // If DB delete fails, remove the cache entry
                await redis.del(`message:${req.params.messageId}`);
                return res.status(500).send({
                    message: 'Error while deleting message content',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    addParticipant = async (req: Request, res: Response) => {
        try {
            const participant: Participant = req.body.participant;

            // Add the participant to Database
            const response = await axios.post(`${process.env.SERVICE_DISCUSSION}/participant/add`, {
                participant,
            });

            // If DB add is successful, add the participant to Redis cache
            const cacheKey = `participant:${participant.id}`; // replace `.id` with your actual participant ID field
            await redis.setex(cacheKey, TTL, JSON.stringify(response.data));

            return res.status(200).send({
                message: 'Participant added successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({ message: 'Participant addition failed!', error: err.response.data });
            } else {
                // If DB write fails, remove the cache entry
                await redis.del(`participant:${req.body.participant.id}`); // replace `.id` with your actual participant ID field
                return res.status(500).send({
                    message: 'Error while requesting data from discussion',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    addbulkParticipant = async (req: Request, res: Response) => {
        try {
            const participants: BulkParticipantRequest = req.body.participants;
            const participantList: Participant[] = participants.participants.map((participant: string) => {
                return {
                    id: 0,
                    discussion_id: participants.discussion_id,
                    member_id: participant,
                };
            });
            const response = await axios.post(`${process.env.SERVICE_DISCUSSION}/participant/addbulk`, {
                participants: participantList,
            });

            // After participants added in DB, update the cache
            const key = `discussion:${participants.discussion_id}:participants`;
            await redis.setex(key, TTL, JSON.stringify(participantList));

            return res.status(200).send({
                message: 'Participants added successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                // If DB write fails, remove the cache entry
                await redis.del(`discussion:${req.body.participants.discussion_id}:participants`);
                return res.status(400).send({
                    message: 'Participants addition failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from discussion',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    removeParticipant = async (req: Request, res: Response) => {
        try {
            const participant: Participant = req.body.participant;
            const response = await axios.post(`${process.env.SERVICE_DISCUSSION}/participant/remove`, {
                participant,
            });

            // After participant removed from DB, update the cache
            const key = `discussion:${participant.discussion_id}:participants`;
            const cachedParticipants = await redis.get(key);
            if (cachedParticipants) {
                let participantList: Participant[] = JSON.parse(cachedParticipants); // get participant list from cache
                participantList = participantList.filter((p: Participant) => p.member_id !== participant.member_id); // remove the participant
                await redis.setex(key, TTL, JSON.stringify(participantList)); // update cache
            }

            return res.status(200).send({
                message: 'Participant removed successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                // If DB write fails, remove the cache entry
                await redis.del(`discussion:${req.body.participant.discussion_id}:participants`);
                return res.status(400).send({
                    message: 'Participant removal failed!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from discussion',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    isParticipant = async (req: Request, res: Response) => {
        try {
            const discussionId: string = req.params.discussionId;
            const memberId: string = req.params.memberId;
            let key = `participant:isParticipant:${discussionId}:${memberId}`;

            // Attempt to retrieve from Redis.
            let data = await redis.get(key);

            if (!data) {
                // If data does not exist in Redis, fetch it from the database.
                const response = await axios.get(
                    `${process.env.SERVICE_DISCUSSION}/participant/isparticipant/${discussionId}/${memberId}`
                );

                // Cache the data in Redis.
                await redis.setex(key, TTL, JSON.stringify(response.data));

                data = JSON.stringify(response.data);
            }

            return res.status(200).send({
                message: 'Participant check successful',
                data: JSON.parse(data),
            });
        } catch (err: any) {
            if (err.response) {
                await redis.del(`participant:isParticipant:${req.params.discussionId}:${req.params.memberId}`);
                return res.status(400).send({
                    message: 'Participant check failed!',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({
                    message: 'Error occurred in discussion',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    getMessages = async (req: Request, res: Response) => {
        try {
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 50;
            const offset = (parseInt(page) - 1) * limit;
            const key = `messages:${req.params.discussionId}:${offset}:${limit}`;

            // Attempt to retrieve from Redis.
            let data = await redis.get(key);

            if (!data) {
                const response = await axios.post(
                    `${process.env.SERVICE_DISCUSSION}/message/${req.params.discussionId}`,
                    {
                        offset,
                        limit,
                    }
                );

                // Cache the data in Redis.
                await redis.setex(key, TTL, JSON.stringify(response.data));

                data = JSON.stringify(response.data);
            }

            return res.status(200).send({
                message: 'Messages fetched successfully',
                data: JSON.parse(data),
            });
        } catch (err: any) {
            if (err.response) {
                await redis.del(`messages:${req.params.discussionId}:${req.query.offset}:${req.query.limit}`);
                return res.status(400).send({
                    message: 'Messages fetch failed!',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({
                    message: 'Error while requesting data from discussion',
                    error: JSON.stringify(err),
                });
            }
        }
    };

    getParticipants = async (req: Request, res: Response) => {
        try {
            const key = `discussion:${req.params.discussionId}:participants`;

            // Try to get the participants from Redis
            const cachedParticipants = await redis.get(key);
            let participants = cachedParticipants ? JSON.parse(cachedParticipants) : null;

            if (!participants) {
                // If the participants are not available in Redis, fetch them from the service
                const response = await axios.get(
                    `${process.env.SERVICE_DISCUSSION}/participant/${req.params.discussionId}`
                );
                participants = response.data;

                // Store the result in Redis for future requests
                await redis.setex(key, TTL, JSON.stringify(participants));
            }

            return res.status(200).send({
                message: 'Participants fetched successfully',
                data: participants,
            });
        } catch (err: any) {
            if (err.response) {
                // If DB read fails, remove the cache entry
                await redis.del(`discussion:${req.params.discussionId}:participants`);
                return res.status(400).send({
                    message: 'Participants fetch failed!',
                    error: err.response.data,
                });
            } else if (err) {
                return res.status(500).send({
                    message: 'Error while requesting data from discussion',
                    error: JSON.stringify(err),
                });
            }
        }
    };
}
