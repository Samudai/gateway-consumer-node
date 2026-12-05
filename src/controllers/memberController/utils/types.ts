import { ClanRole, FetchMemberType, InviteStatus, RewardType } from './enums';

export interface MemberSocial {
    [key: string]: string;
}

/**
 * Member Type
 * @typedef {Member} Member
 *
 */
// Member
export type Member = {
    member_id: string;
    username: string;
    did: string;
    open_for_opportunity: boolean;
    captain: boolean;

    //optionals
    name?: string;
    email?: string;
    about?: string;
    skills: string[];
    profile_picture?: string;
    ceramic_stream?: string;
    subdomain?: string;

    invite_code?: string;

    created_at?: string;
    updated_at?: string;
};

/**
 * MemberResponse Type
 * @typedef {MemberResponse} MemberResponse
 *
 */
export type MemberResponse = {
    member_id: string;
    username: string;
    did: string;
    open_for_opportunity: boolean;
    captain: boolean;

    //optionals
    name?: string;
    email?: string;
    about?: string;
    skills: string[];
    profile_picture?: string;
    socials?: MemberSocial[];
    ceramic_stream?: string;
    subdomain?: string;

    discord: MemberDiscord;
    wallets: WalletView[];
    default_wallet_address: string;

    invite_code?: string;
    invite_count: number;

    created_at?: string;
    updated_at?: string;
};

/**
 * MemberDiscord Type
 * @typedef {MemberDiscord} MemberDiscord
 *
 */
// MemberDiscord
export type MemberDiscord = {
    discord_user_id: string;
    username: string;
    avatar: string;
    discriminator: string;
    public_flags: number;
    flags: number;
    banner: string | null;
    banner_color: string | null;
    accent_color: number | null;
    locale: string;
    mfa_enabled: boolean;
    email: string;
    verified: boolean;
};

/**
 * Wallet Type
 * @typedef {Wallet} Wallet
 *
 */
//Wallets
export type Wallet = {
    id: string;
    member_id: string;
    wallet_address: string;
    chain_id: string;
    default: boolean;
};

/**
 * Chain Type
 * @typedef {Chain} Chain
 *
 */
export type Chain = {
    id: string;
    network: string;
    name: string;
    chain_id: string;
    type: string;
    currency: string;
};

/**
 * WalletView Type
 * @typedef {WalletView} WalletView
 *
 */
export type WalletView = {
    wallet_id: string;
    wallet_address: string;
    chain_id: string;
    default: boolean;
};

/**
 * Social Type
 * @typedef {Social} Social
 *
 */
//Socials
export type Social = {
    id: string;
    member_id: string;
    type: string;
    url: string;

    created_at?: string;
    updated_at?: string;
};

/**
 * Onboarding Type
 * @typedef {Onboarding} Onboarding
 *
 */
export type Onboarding = {
    member_id: string;
    admin: boolean;
    contributor: boolean;
    invite_code: string;
};

/**
 * MemberFilter Type
 * @typedef {MemberFilter} MemberFilter
 *
 */
export type MemberFilter = {
    skills: string[];
};

/**
 * ConnectionRequest Type
 * @typedef {ConnectionRequest} ConnectionRequest
 *
 */
//Connections
export type ConnectionRequest = {
    id: string;
    sender_id: string;
    receiver_id: string;
    status: InviteStatus;

    created_at?: string;
    updated_at?: string;
};

/**
 * Connection Type
 * @typedef {Connection} Connection
 *
 */
export type Connection = {
    member: Member;
    id: string;
    sender_id?: string;
    receiver_id?: string;
    status: InviteStatus;
};

/**
 * Clan Type
 * @typedef {Clan} Clan
 *
 */
//Clans
export type Clan = {
    clan_id: string;
    name: string;
    visbility: string;
    avatar: string;
    created_by: string;

    created_at?: string;
    updated_at?: string;
};

/**
 * ClanMember Type
 * @typedef {ClanMember} ClanMember
 *
 */
export type ClanMember = {
    clan_id: string;
    member_id: string;
    role: ClanRole;
    username: string;
    profile_picture: string;
    notification: boolean;

    created_at?: string;
};

/**
 * ClanView Type
 * @typedef {ClanView} ClanView
 *
 */
export type ClanView = {
    clan_id: string;
    name: string;
    visbility: string;
    avatar: string;
    created_by: string;

    members: ClanMember[];

    created_at?: string;
    updated_at?: string;
};

/**
 * ClanInvite Type
 * @typedef {ClanInvite} ClanInvite
 *
 */
export type ClanInvite = {
    id: string;
    clan_id: string;
    sender_id: string;
    invite_code: string;
    status: InviteStatus;
    receiver_id: string;

    created_at?: string;
    updated_at?: string;
};

/**
 * ClanMemberInfo Type
 * @typedef {ClanMemberInfo} ClanMemberInfo
 *
 */
export type ClanMemberInfo = {
    member_id: string;
    username: string;
    profile_picture: string;
};

/**
 * ClanProjectInfo Type
 * @typedef {ClanProjectInfo} ClanProjectInfo
 *
 */
export type ClanProjectInfo = {
    project_id: string;
    title: string;
    progress?: number;
};

/**
 * ClanBountyInfo Type
 * @typedef {ClanBountyInfo} ClanBountyInfo
 *
 */
export type ClanBountyInfo = {
    value: number;
    data: number[];
};

/**
 * ClanResponse Type
 * @typedef {ClanResponse} ClanResponse
 *
 */
export type ClanResponse = {
    clan_id: string;
    name: string;
    visbility: string;
    avatar: string;
    created_by: string;

    members: ClanMemberInfo[];
    admin: ClanMemberInfo;

    projects?: {
        active: ClanProjectInfo[];
        completed: ClanProjectInfo[];
    };

    earned_badges?: string[];
    skills?: string[];
    reviews?: string[];
    applications?: string[];
    total_bounty?: ClanBountyInfo;
    chat_id?: string;

    created_at?: string;
    updated_at?: string;
};

/**
 * MemberFetch Type
 * @typedef {MemberFetch} MemberFetch
 *
 */
export type MemberFetch = {
    type: FetchMemberType;
    value: string;
};

/**
 * GuildForMember Type
 * @typedef {GuildForMember} GuildForMember
 *
 */
export type GuildForMember = {
    id: string;
    bot: boolean;
    username: string;
    discriminator: string;
    avatar: string | null;
    guild_id: string;
    joined_at: string;
    nickname: string | null;
    roles: string[];
    guild_data: GuildData[];
};

/**
 * GuildData Type
 * @typedef {GuildData} GuildData
 *
 */
export type GuildData = {
    id: string;
    name: string;
    icon: string | null;
    available: boolean;
    splash: string | null;
    banner: string | null;
    description: string | null;
    member_count: number;
    joined_at: string;
    max_members: number | null;
    owner_id: string;
    features: string[];
};

/**
 * MapDiscordParams Type
 * @typedef {MapDiscordParams} MapDiscordParams
 *
 */
export type MapDiscordParams = {
    member_id: string;
    guild_info: GuildInfo[];
};

/**
 * GuildInfo Type
 * @typedef {GuildInfo} GuildInfo
 *
 */
export type GuildInfo = {
    guild_id: string;
    discord_roles: string[];
    joined_at: string;
};

/**
 * Review Type
 * @typedef {Review} Review
 *
 */
export type Review = {
    id: string;
    member_id: string;
    reviewer_id: string;
    content: string;
    rating: number;
};

/**
 * MemberReviewResponse Type
 * @typedef {MemberReviewResponse} MemberReviewResponse
 *
 */
export type MemberReviewResponse = {
    id: string;
    member_id: string;
    reviewer_id: string;
    content: string;
    rating: number;

    created_at?: string;

    name: string;
    username: string;
    profile_picture: string;
};

/**
 * MemberReward Type
 * @typedef {MemberReward} MemberReward
 *
 */
export type MemberReward = {
    member_id: string;
    dao_id: string;
    link_id: string;
    type: RewardType;
    amount: number;
    currency: string;

    created_at?: string;
};
