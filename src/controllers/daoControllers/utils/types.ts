import { IMember, ProjectResponse } from '../../projectController/utils/types';
import { DAOType, InviteStatus } from './enums';

interface Requirements {
    [key: string]: string;
}

/**
 * DAO Type
 * @typedef {DAO} DAO
 *
 */
export type DAO = {
    dao_id: string;
    name: string;
    guild_id: string;
    about?: string;
    profile_picture?: string;
    contract_address?: string;
    snapshot?: string;
    owner_id?: string;
    onboarding: boolean;
    dao_type: DAOType;
    created_at?: string;
    updated_at?: string;
};

/**
 * DAOMember Type
 * @typedef {DAOMember} DAOMember
 *
 */
export type DAOMember = {
    dao_id: string;
    member_id: string;

    created_at?: string;
};

/**
 * DAORole Type
 * @typedef {DAORole} DAORole
 *
 */
export type DAORole = {
    dao_id: string;
    role_id: string;
    name: string;
    discord_role_id: string;

    created_at?: string;
    updated_at?: string;
};

/**
 * DAOMemberRole Type
 * @typedef {DAOMemberRole} DAOMemberRole
 *
 */
export type DAOMemberRole = {
    dao_id: string;
    member_id: string;
    role_id: string;
};

/**
 * MemberRoleDiscord Type
 * @typedef {MemberRoleDiscord} MemberRoleDiscord
 *
 */
export type MemberRoleDiscord = {
    dao_id: string;
    member_id: string;
    discord_role_id: string[];
};

/**
 * DAOView Type
 * @typedef {DAOView} DAOView
 *
 */
export type DAOView = {
    dao_id: string;
    guild_id: string;
    name: string;
    onboarding: boolean;
    about?: string;
    profile_picture?: string;
    contract_address?: string;
    wallet_address?: string;
    owner_id?: string;
    snapshot?: string;

    dao_type: DAOType;

    members: string[];
    roles: string[];
    socials: DAOSocial[]; //Socials
    tokens: string[]; //Tokens

    created_at?: string;
    updated_at?: string;
};

/**
 * DAOInvite Type
 * @typedef {DAOInvite} DAOInvite
 *
 */
export type DAOInvite = {
    id: number;
    dao_id: string;
    sender_id: string;
    receiver_id: string;
    invite_code: string;
    status: InviteStatus;

    created_at?: string;
    updated_at?: string;
};

/**
 * MemberDAOView Type
 * @typedef {MemberDAOView} MemberDAOView
 *
 */
export type MemberDAOView = {
    member_id: string;
    dao_id: string;
    name: string;
    guild_id: string;
    onboarding: boolean;
    dao_type: DAOType;

    about?: string;
    profile_picture?: string;
    owner_id?: string;
    snapshot: string;

    roles: DAORole[];
    access: string;
    token_gating: boolean;

    dao_created?: string;
    dao_updated?: string;
    member_joined?: string;
};

/**
 * DAOSocial Type
 * @typedef {DAOSocial} DAOSocial
 *
 */
export type DAOSocial = {
    id: number;
    dao_id: string;
    type: string;
    url: string;

    created_at?: string;
    updated_at?: string;
};

/**
 * FavouriteDAO Type
 * @typedef {FavouriteDAO} FavouriteDAO
 *
 */
export type FavouriteDAO = {
    favourite_id: string;
    dao_id: string;
    member_id: string;

    created_at?: string;
};

/**
 * Department Type
 * @typedef {Department} Department
 *
 */
export type Department = {
    department_id: string;
    dao_id: string;
    name: string;

    created_at?: string;
    updated_at?: string;
};

/**
 * Collaboration Type
 * @typedef {Collaboration} Collaboration
 *
 */
export type Collaboration = {
    collaboration_id: string;
    applying_member_id: string;
    from_dao_id: string;
    to_dao_id: string;
    status: string;
    title: string;
    department: string;
    description: string;
    requirements?: Requirements;
    benefits: string;
    attachment: string;

    replying_member_id: string;

    created_at?: string;
    updated_at?: string;
};

/**
 * Token Type
 * @typedef {Token} Token
 *
 */
export type Token = {
    id: number;
    dao_id: string;
    ticker: string;
    contract_address: string;
    average_time_held: string;
    holders: number;

    created_at?: string;
    updated_at?: string;
};

/**
 * TokenGating Type
 * @typedef {TokenGating} TokenGating
 *
 */
export type TokenGating = {
    id: number;
    dao_id: string;
    type: string;
    contract_address: string;
    minimum_value: string;
    chain_id: number;

    created_at?: string;
    updated_at?: string;
};

/**
 * Blog Type
 * @typedef {Blog} Blog
 *
 */
export type Blog = {
    id: number;
    dao_id: string;
    link: string;
    metadata?: any;
    created_at?: string;
};

/**
 * Review Type
 * @typedef {Review} Review
 *
 */
export type Review = {
    id: number;
    dao_id: string;
    member_id: string;
    content: string;
    rating?: number;

    created_at?: string;
};

/**
 * ReviewResponse Type
 * @typedef {ReviewResponse} ReviewResponse
 *
 */
export type ReviewResponse = {
    id: number;
    dao_id: string;
    member_id: string;
    content: string;
    rating?: number;
    member: IMember;
    created_at?: string;
};

/**
 * Analytics Type
 * @typedef {Analytics} Analytics
 *
 */
export type Analytics = {
    dao_id: string;
    member_id: string;
    visitor_ip: string;
};

/**
 * DataPoint Type
 * @typedef {DataPoint} DataPoint
 *
 */
export type DataPoint = {
    date: string;
    value: number;
};

/**
 * TeamMemberResponse Type
 * @typedef {TeamMemberResponse} TeamMemberResponse
 *
 */
export type TeamMemberResponse = {
    member: IMember;
    projects: ProjectResponse[];
    role: DAORole[];
    last_activity: any;
    skills: string[];
    member_since?: string;
};

/**
 * TeamMember Type
 * @typedef {TeamMember} TeamMember
 *
 */
export type TeamMember = {
    member_id: string;
    name?: string;
    username: string;
    profile_picture?: string;

    dao_id: string;
    roles?: DAORole[];
    access?: string;

    task_count: number;

    member_joined?: string;
};

/**
 * FavouriteDAOResponse Type
 * @typedef {FavouriteDAOResponse} FavouriteDAOResponse
 *
 */
export type FavouriteDAOResponse = {
    favourite_id: string;
    dao_id: string;
    member_id: string;

    created_at?: string;

    name: string;
    profile_picture?: string;
};
