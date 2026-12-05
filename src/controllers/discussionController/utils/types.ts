import { IMember } from '../../projectController/utils/types';
import { DiscussionCategory, MessageType } from './enums';

/**
 * Discussion Type
 * @typedef {Discussion} Discussion
 *
 */
export type Discussion = {
    discussion_id?: string;
    dao_id: string;
    topic: string;
    closed: boolean;
    category: DiscussionCategory;
    category_id?: string;

    description?: string;
    created_by?: string;
    updated_by?: string;

    proposal_id?: string;

    created_at?: string;
    updated_at?: string;
};

/**
 * Participant Type
 * @typedef {Participant} Participant
 *
 */
export type Participant = {
    id: number;
    discussion_id: string;
    member_id: string;

    created_at?: string;
};

/**
 * Message Type
 * @typedef {Message} Message
 *
 */
export type Message = {
    message_id: string;
    discussion_id: string;
    type: MessageType;

    content?: string;
    sender_id: string;
    attachment_link?: string;
    metadata?: any;

    created_at?: string;
    updated_at?: string;
};

/**
 * MessageResponse Type
 * @typedef {MessageResponse} MessageResponse
 *
 */
export type MessageResponse = {
    message_id: string;
    discussion_id: string;
    type: MessageType;

    content?: string;
    sender_id: string;
    attachment_link?: string;
    metadata?: any;

    sender?: IMember;

    created_at?: string;
    updated_at?: string;
};

/**
 * DiscussionResponse Type
 * @typedef {DiscussionResponse} DiscussionResponse
 *
 */
export type DiscussionResponse = {
    discussion_id: string;
    dao_id: string;
    topic: string;
    closed: boolean;
    description?: string;
    proposal_id?: string;

    category: DiscussionCategory;
    category_id?: string;
    closed_on: string;

    updated_by: string;

    created_at: string;
    updated_at: string;

    created_by: IMember;

    participants: IMember[];
    messages: MessageResponse[];

    opted_in?: boolean;
};
