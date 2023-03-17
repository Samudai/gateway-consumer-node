import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import {
    AddSuccess,
    CreateSuccess,
    FetchSuccess,
    UniversalSuccess,
    UpdateSuccess,
} from '../../lib/helper/Responsehandler';
import { bulkMemberMap, mapMemberToUsername } from '../../lib/memberUtils';
import { Discussion, DiscussionResponse, Message, MessageResponse, Participant } from './utils/types';

export class DiscussionController {
    /**
     * A type
     * @typedef {object} createDis
     * @property {Discussion} discussion.required - The discussion
     * @property {Array<string>} participants.required - The participants array
     */

    /**
     * POST /api/discussion/create
     * @summary create
     * @tags discussion
     * @security BasicAuth
     * @param {createDis} request.body.required - createDis type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const discussion: Discussion = req.body.discussion;
            const participants: string[] = req.body.participants;
            const response = await axios.post(`${process.env.SERVICE_DISCUSSION}/discussion/create`, {
                discussion,
            });
            const discussionId: string = response.data.discussion_id;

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
            const participantResp = await axios.post(`${process.env.SERVICE_DISCUSSION}/participant/addbulk`, {
                participants: participantList,
            });
            return new CreateSuccess(res, 'Discussion', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Discussion creation failed!'));
        }
    };

    /**
     * POST /api/discussion/update
     * @summary update
     * @tags discussion
     * @security BasicAuth
     * @param {Discussion} request.body.required - createDis type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    update = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const discussion: Discussion = req.body.discussion;
            const response = await axios.post(`${process.env.SERVICE_DISCUSSION}/discussion/update`, {
                discussion,
            });
            return new UpdateSuccess(res, 'Discussion', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Discussion update failed!'));
        }
    };

    /**
     * A type
     * @typedef {object} closeDis
     * @property {string} discussion_id.required - The discussion_id
     * @property {boolean} closed.required - The closed
     * @property {string} updated_by.required - The updated_by
     */

    /**
     * POST /api/discussion/close
     * @summary close
     * @tags discussion
     * @security BasicAuth
     * @param {closeDis} request.body.required - createDis type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    close = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const discussion_id: string = req.body.discussion_id;
            const closed: boolean = req.body.closed;
            const updated_by: string = req.body.updated_by;
            const response = await axios.post(`${process.env.SERVICE_DISCUSSION}/discussion/close`, {
                discussion_id,
                closed,
                updated_by,
            });
            return new UniversalSuccess(res, 'Discussion Closed', response.data);
        } catch (err: any) {
            return next(new ErrorException(err, 'Discussion close failed!'));
        }
    };

    /**
     * GET /api/discussion/get/{discussionId}
     * @summary getDiscussionById
     * @tags discussion
     * @security BasicAuth
     * @param {string} discussionId.path - Enter a discussionId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getDiscussionById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const discussion_id: string = req.params.discussionId;
            const response = await axios.get(`${process.env.SERVICE_DISCUSSION}/discussion/${discussion_id}`);
            return new FetchSuccess(res, 'Discussion', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Discussion fetch failed!'));
        }
    };

    /**
     * GET /api/discussion/getall/{daoId}
     * @summary getDiscussionByDAO
     * @tags discussion
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getDiscussionByDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId: string = req.params.daoId;
            const empty: boolean = req.query.empty?.toString() === 'true';
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 10;
            const offset = (parseInt(page) - 1) * limit;
            let discussionResponse: DiscussionResponse[] = [];
            const discussionResult = await axios.post(`${process.env.SERVICE_DISCUSSION}/discussion/bydao/${daoId}`, {
                empty: empty,
                offset: offset,
                limit: limit,
            });

            if (discussionResult.data && discussionResult.data.length > 0) {
                for (let discussion of discussionResult.data) {
                    const participants = await bulkMemberMap(discussion.participants);
                    discussion.participants = participants;

                    if (discussion.messages.length > 0) {
                        let messageResponse: MessageResponse[] = [];
                        for (let message of discussion.messages) {
                            const messageSender = await mapMemberToUsername(message.sender_id);

                            messageResponse.push({
                                ...message,
                                sender: {
                                    name: messageSender ? messageSender.name : 'Unknown',
                                    username: messageSender ? messageSender.username : 'Unknown',
                                    profile_picture: messageSender ? messageSender.profile_picture : '',
                                    member_id: message.sender_id,
                                },
                            });
                        }
                        discussion.messages = messageResponse;
                    }
                    const createdBy = await mapMemberToUsername(discussion.created_by);

                    if (createdBy) {
                        discussion.created_by = {
                            member_id: createdBy?.member_id,
                            username: createdBy?.username,
                            profile_picture: createdBy?.profile_picture,
                            name: createdBy?.name,
                        };
                    } else {
                        discussion.created_by = {
                            member_id: discussion.created_by,
                            username: '',
                            profile_picture: '',
                            name: '',
                        };
                    }

                    discussionResponse.push({
                        ...discussion,
                    });
                }
            }
            return new FetchSuccess(res, 'Discussion', discussionResponse);
        } catch (err: any) {
            return next(new ErrorException(err, 'Discussion fetch failed!'));
        }
    };

    /**
     * GET /api/discussion/byproposal/{proposalId}
     * @summary getDiscussionByProposal
     * @tags discussion
     * @security BasicAuth
     * @param {string} proposalId.path - Enter a proposalId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getDiscussionByProposal = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const proposalId: string = req.params.proposalId;
            const discussionResult = await axios.get(
                `${process.env.SERVICE_DISCUSSION}/discussion/byproposal/${proposalId}`
            );
            return new FetchSuccess(res, 'Discussion by Proposal', discussionResult);
        } catch (err: any) {
            return next(new ErrorException(err, 'Discussion fetch failed!'));
        }
    };

    /**
     * GET /api/discussion/getfor/{memberId}
     * @summary getDiscussionForMember
     * @tags discussion
     * @security BasicAuth
     * @param {string} memberId.path - Enter a memberId
     * @param {string} daoId.query.required  - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getDiscussionForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId: string = req.params.memberId;
            const daoId: string = req.query.daoId ? req.query.daoId.toString() : '';
            // const page: string = req.query.page ? (req.query.page as string) : '1';
            // const limit = 10;
            // const offset = (parseInt(page) - 1) * limit;

            let discussionResponse: DiscussionResponse[] = [];
            const discussionResult = await axios.post(`${process.env.SERVICE_DISCUSSION}/discussion/formember`, {
                dao_id: daoId,
                member_id: memberId,
            });

            if (discussionResult.data && discussionResult.data.length > 0) {
                for (let discussion of discussionResult.data) {
                    const participants = await bulkMemberMap(discussion.participants);
                    discussion.participants = participants;

                    if (discussion.messages.length > 0) {
                        let messageResponse: MessageResponse[] = [];
                        for (let message of discussion.messages) {
                            const messageSender = await mapMemberToUsername(message.sender_id);

                            messageResponse.push({
                                ...message,
                                sender: {
                                    name: messageSender ? messageSender.name : 'Unknown',
                                    username: messageSender ? messageSender.username : 'Unknown',
                                    profile_picture: messageSender ? messageSender.profile_picture : '',
                                    member_id: message.sender_id,
                                },
                            });
                        }
                        discussion.messages = messageResponse;
                    }
                    const createdBy = await mapMemberToUsername(discussion.created_by);

                    if (createdBy) {
                        discussion.created_by = {
                            member_id: createdBy?.member_id,
                            username: createdBy?.username,
                            profile_picture: createdBy?.profile_picture,
                            name: createdBy?.name,
                        };
                    } else {
                        discussion.created_by = {
                            member_id: discussion.created_by,
                            username: '',
                            profile_picture: '',
                            name: '',
                        };
                    }

                    discussionResponse.push({
                        ...discussion,
                    });
                }
            }
            return new FetchSuccess(res, 'Discussion', discussionResponse);
        } catch (err: any) {
            return next(new ErrorException(err, 'Discussion fetch failed!'));
        }
    };

    /**
     * POST /api/discussion/message/create
     * @summary createMessage
     * @tags discussion
     * @security BasicAuth
     * @param {Message} request.body.required - Message type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createMessage = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const message: Message = req.body.message;
            const response = await axios.post(`${process.env.SERVICE_DISCUSSION}/message/create`, {
                message,
            });
            return new CreateSuccess(res, 'Message', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Message creationg failed!'));
        }
    };

    /**
     * POST /api/discussion/participant/add
     * @summary addParticipant
     * @tags discussion
     * @security BasicAuth
     * @param {Message} request.body.required - Message type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    addParticipant = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const participant: Participant = req.body.participant;
            const response = await axios.post(`${process.env.SERVICE_DISCUSSION}/participant/add`, {
                participant,
            });
            return new AddSuccess(res, 'Participant', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Participants addition failed!'));
        }
    };

    /**
     * POST /api/discussion/participant/remove
     * @summary removeParticipant
     * @tags discussion
     * @security BasicAuth
     * @param {Participant} request.body.required - Participant type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    removeParticipant = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const participant: Participant = req.body.participant;
            const response = await axios.post(`${process.env.SERVICE_DISCUSSION}/participant/remove`, {
                participant,
            });
            return new UniversalSuccess(res, 'Participant removed', response.data);
        } catch (err: any) {
            return next(new ErrorException(err, 'Participant removal failed!'));
        }
    };

    /**
     * GET /api/discussion/isparticipant/{discussionId}/{memberId}
     * @summary isParticipant
     * @tags discussion
     * @security BasicAuth
     * @param {string} discussionId.path - Enter a discussionId
     * @param {string} memberId.path - Enter a memberId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    isParticipant = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const discussionId: string = req.params.discussionId;
            const memberId: string = req.params.memberId;
            const response = await axios.get(
                `${process.env.SERVICE_DISCUSSION}/participant/isparticipant/${discussionId}/${memberId}`
            );
            return new UniversalSuccess(res, 'Participant checked', response.data);
        } catch (err: any) {
            return next(new ErrorException(err, 'Participants check failed!'));
        }
    };

    /**
     * GET /api/discussion/message/{discussionId}
     * @summary getMessages
     * @tags discussion
     * @security BasicAuth
     * @param {string} discussionId.path - Enter a discussionId
     * @param {string} page.query.required - Enter a page number
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getMessages = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 50;
            const offset = (parseInt(page) - 1) * limit;

            let messageResponse: MessageResponse[] = [];

            const response = await axios.post(`${process.env.SERVICE_DISCUSSION}/message/${req.params.discussionId}`, {
                offset,
                limit,
            });

            if (response.data && response.data.length > 0) {
                for (let message of response.data) {
                    const member = await mapMemberToUsername(message.sender_id);
                    const messageData: MessageResponse = {
                        ...message,
                    };
                    if (member) {
                        messageData.sender = {
                            name: member.name,
                            username: member.username,
                            member_id: member.member_id,
                            profile_picture: member.profile_picture,
                        };
                    } else {
                        messageData.sender = {
                            name: 'Unknown',
                            username: 'Unknown',
                            member_id: message.sender_id,
                            profile_picture: '',
                        };
                    }

                    messageResponse.push(messageData);
                }
            }
            return new FetchSuccess(res, 'Messages', messageResponse);
        } catch (err: any) {
            return next(new ErrorException(err, 'Messages fetch failed!'));
        }
    };

    /**
     * GET /api/discussion/participant/{discussionId}
     * @summary getParticipants
     * @tags discussion
     * @security BasicAuth
     * @param {string} discussionId.path - Enter a discussionId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getParticipants = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const response = await axios.get(
                `${process.env.SERVICE_DISCUSSION}/participant/${req.params.discussionId}`
            );
            return new FetchSuccess(res, 'Participants', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Participants fetch failed!'));
        }
    };
}
