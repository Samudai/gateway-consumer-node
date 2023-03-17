import { DAOEventContext, DAOEventType, MemberEventContext, MemberEventType } from './enums';

/**
 * DiscoverDAOResponse Type
 * @typedef {DiscoverDAOResponse} DiscoverDAOResponse
 *
 */
export type DiscoverDAOResponse = {
    dao_id: string;
    name: string;
    profile_picture?: string;

    bounties_open?: number;
    bounties_total?: number;

    opportunities_open?: number;
    opportunities_total?: number;

    projects_ongoing: number;
    projects_completed: number;
};

/**
 * DiscoverMemberResponse Type
 * @typedef {DiscoverMemberResponse} DiscoverMemberResponse
 *
 */
export type DiscoverMemberResponse = {
    member_id: string;
    username: string;
    name: string;
    profile_picture?: string;
    skills: string[];

    badges_earned?: number;

    tasks_ongoing?: number;
    tasks_completed?: number;
};

/**
 * DAOEvent Type
 * @typedef {DAOEvent} DAOEvent
 *
 */
export type DAOEvent = {
    dao_id: string;
    event_type: DAOEventType;
    event_context: DAOEventContext;
};

/**
 * MemberEvent Type
 * @typedef {MemberEvent} MemberEvent
 *
 */
export type MemberEvent = {
    member_id: string;
    event_type: MemberEventType;
    event_context: MemberEventContext;
};
