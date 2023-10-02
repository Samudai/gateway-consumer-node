import { AccessEnums, DAOEnums } from '@samudai_xyz/gateway-consumer-types';
import Joi from 'joi';

export const blogDataSchema = Joi.object({
    id: Joi.string().required(),
    dao_id: Joi.string().required(),
    link: Joi.string().required(),
    created_at: Joi.string().isoDate().required(),
    metadata: Joi.object({
        ogTitle: Joi.string().default(''),
        ogDescription: Joi.string().default(''),
        ogImage: Joi.object({
            url: Joi.string().default(''),
        }).required(),
    }).required(),
});

export const getBlogResponseSchema = Joi.object({
    message: Joi.string().default(''),
    error: Joi.any().default(''),
    data: Joi.array().items(blogDataSchema).default([]),
});

export const IMemberSchema = Joi.object({
    member_id: Joi.string().required(),
    username: Joi.string().required(),
    profile_picture: Joi.string().default(''),
    name: Joi.string().default(''),
});

export const CollaborationResponseSchema = Joi.object({
    collaboration_id: Joi.string().required(),
    applying_member: IMemberSchema.required(),
    from_dao_id: Joi.string().required(),
    to_dao_id: Joi.string().required(),
    status: Joi.string().required(),
    title: Joi.string().required(),
    department: Joi.string().default(''),
    description: Joi.string().required(),
    requirements: Joi.array().items(Joi.string()).default([]),
    benefits: Joi.string().required(),
    attachment: Joi.string().required(),
    scope: Joi.string().required(),
    replying_member: IMemberSchema.required(),
    created_at: Joi.string().default(''),
    updated_at: Joi.string().default(''),
});

export const fetchCollaborationResponseSchema = Joi.object({
    message: Joi.string().required(),
    data: Joi.array().items(CollaborationResponseSchema).default([]),
    error: Joi.string().default(''),
});

export const DAOSocialSchema = Joi.object({
    id: Joi.number().required(),
    dao_id: Joi.string().required(),
    type: Joi.string().required(),
    url: Joi.string().required(),
    created_at: Joi.string().default(''),
    updated_at: Joi.string().default(''),
});

export const DaoCollaborationPassSchema = Joi.object({
    collaboration_pass_id: Joi.string().required(),
    claimed: Joi.boolean().required(),
});

export const CollaborationsSchema = Joi.object({
    collaboration_id: Joi.string().required(),
    dao_id: Joi.string().required(),
    name: Joi.string().required(),
    profile_picture: Joi.string().required(),
});

export const DAOViewSchema = Joi.object({
    dao_id: Joi.string().required(),
    guild_id: Joi.string().required(),
    name: Joi.string().required(),
    onboarding: Joi.boolean().required(),
    about: Joi.string().default(''),
    profile_picture: Joi.string().default(''),
    contract_address: Joi.string().default(''),
    wallet_address: Joi.string().default(''),
    owner_id: Joi.string().default(''),
    snapshot: Joi.string().default(''),
    dao_type: Joi.string().valid(DAOEnums.DAOType.GENERAL).required(),
    members: Joi.array().items(IMemberSchema).default([]),
    members_profile_pictures: Joi.array().items(Joi.string()).default([]),
    members_count: Joi.number().default(0),
    roles: Joi.array().items(Joi.string()).required(),
    socials: Joi.array().items(DAOSocialSchema).default([]),
    tokens: Joi.array().items(Joi.string()).required(),
    created_at: Joi.string().default(''),
    updated_at: Joi.string().default(''),
    open_to_collaboration: Joi.boolean().default(false),
    tags: Joi.array().items(Joi.string()).default([]),
    poc_member: IMemberSchema.optional(),
    ismember: Joi.string().default(''),
    join_dao_link: Joi.string().default(''),
    collaboration_pass: DaoCollaborationPassSchema.required(),
    collaborations: Joi.array().items(CollaborationsSchema).default([]),
});

export const getSingleDaoResponseSchema = Joi.object({
    message: Joi.string().required(),
    data: Joi.object({
        dao: DAOViewSchema,
    }).default({ dao: {} }),
    error: Joi.string().default(''),
});

export const getLatestDaoForMemberResponseSchema = Joi.object({
    data: Joi.object({
        dao: Joi.object({
            dao_id: Joi.string().required(),
        }).default({ dao_id: '' }),
    }).default({ dao: {} }),
    message: Joi.string().required(),
});

export const RoleSchema = Joi.object({
    dao_id: Joi.string().required(),
    role_id: Joi.string().required(),
    name: Joi.string().required(),
    discord_role_id: Joi.string().required(),
});

export const daoDataSchema = Joi.object({
    member_id: Joi.string().required(),
    dao_id: Joi.string().required(),
    name: Joi.string().required(),
    guild_id: Joi.string().required(),
    onboarding: Joi.boolean().required(),
    about: Joi.string().default(''),
    profile_picture: Joi.string().default(''),
    owner_id: Joi.string().default(''),
    roles: Joi.array().items(RoleSchema).required(),
    token_gating: Joi.boolean().required(),
    dao_type: Joi.string().valid(DAOEnums.DAOType.GENERAL).required(),
    access: Joi.array()
        .items(Joi.string().valid(...Object.values(AccessEnums.AccessType)))
        .required(),
    created_at: Joi.string().required(),
    updated_at: Joi.string().default(''),
    snapshot: Joi.string().required(),
});

export const getAllTagsResponseSchema = Joi.object({
    message: Joi.string().default(''),
    error: Joi.string().default(''),
    data: Joi.object({
        tags: Joi.array().items(Joi.string()).default([]),
    }).default({ tags: [] }),
});

export const checkSubdomainDaoResponseSchema = Joi.object({
    message: Joi.string().default(''),
    data: Joi.object({
        exists: Joi.boolean().default(false),
    }).default({ exists: false }),
    error: Joi.string().default(''),
});

export const SubdomainInfoSchema = Joi.object({
    dao_id: Joi.string().required(),
    subdomain_claimed: Joi.string().required(),
    provider_address: Joi.string().required(),
    approved: Joi.boolean().required(),
});

export const fetchSubdomainInfoResponseSchema = Joi.object({
    message: Joi.string().default(''),
    data: Joi.object({
        data: SubdomainInfoSchema,
    }).optional(),
    error: Joi.string().default(''),
});

export const AnalyticsSchema = Joi.object({
    date: Joi.string().isoDate().required(),
    value: Joi.number().required(),
});

export const GetPageVisitsResponseSchema = Joi.object({
    message: Joi.string().default(''),
    data: Joi.object({
        analytics: Joi.array().items(AnalyticsSchema).default([]),
    }).required(),
});

export const CountsSchema = Joi.object({
    date: Joi.string().isoDate().required(),
    value: Joi.number().required(),
});

export const GetJobApplicantsResponseSchema = Joi.object({
    message: Joi.string().default(''),
    data: Joi.object({
        counts: Joi.array().items(CountsSchema).default([]),
    }).required(),
});

export const OpenTaskCountSchema = Joi.object({
    date: Joi.string().isoDate().required(),
    value: Joi.number().required(),
});

export const GetActiveProjectTasksResponseSchema = Joi.object({
    message: Joi.string().default(''),
    data: Joi.object({
        open_task_count: Joi.array().items(OpenTaskCountSchema).default([]),
    }).required(),
});

export const ActiveForumCountSchema = Joi.object({
    date: Joi.string().isoDate().required(),
    value: Joi.number().required(),
});

export const GetActiveForumsResponseSchema = Joi.object({
    message: Joi.string().default(''),
    data: Joi.object({
        active_forum_count: Joi.array().items(ActiveForumCountSchema).default([]),
    }).required(),
});

export const PendingProposalCountSchema = Joi.object({
    date: Joi.string().isoDate().required(),
    value: Joi.number().required(),
});

export const GetPendingProposalsResponseSchema = Joi.object({
    message: Joi.string().default(''),
    data: Joi.object({
        pending_proposal_count: Joi.array().items(PendingProposalCountSchema).default([]),
    }).required(),
});

export const PayoutCurrencySchema = Joi.object({
    currency: Joi.string().required(),
    symbol: Joi.string().default(''),
    balance: Joi.string().required(),
    token_address: Joi.string().required(),
    name: Joi.string().required(),
    decimal: Joi.number().required(),
    logo_uri: Joi.string().required(),
});

export const PayoutSchema = Joi.object({
    payout_id: Joi.string().required(),
    name: Joi.string().required(),
    member_id: Joi.string().required(),
    link_type: Joi.string().required(),
    link_id: Joi.string().required(),
    provider_id: Joi.string().required(),
    receiver_address: Joi.string().default(''),
    payout_amount: Joi.number().required(),
    payout_currency: PayoutCurrencySchema.required(),
    token_address: Joi.string().default(''),
    completed: Joi.boolean().required(),
    provider_exists: Joi.boolean().default(false),
    created_at: Joi.string().isoDate().default(''),
    updated_at: Joi.string().isoDate().default(''),
});

export const GithubPRSchema = Joi.object({
    id: Joi.string().required(),
    title: Joi.string().required(),
    html_url: Joi.string().required(),
    state: Joi.string().required(),
});

export const TaskSchema = Joi.object({
    task_id: Joi.string().default(''),
    project_id: Joi.string().required(),
    title: Joi.string().required(),
    description: Joi.string().default(''),
    description_raw: Joi.string().default(''),
    col: Joi.number().required(),
    created_by: Joi.string().required(),
    updated_by: Joi.string().default(''),
    position: Joi.number().required(),
    poc_member_id: Joi.string().default(''),
    github_issue: Joi.number().default(0),
    notion_page: Joi.string().default(''),
    notion_property: Joi.string().default(''),
    tags: Joi.array().items(Joi.string()).default([]),
    deadline: Joi.string().isoDate().default(''),
    assignee_member: Joi.array().items(Joi.string()).default([]),
    assignee_clan: Joi.array().items(Joi.string()).default([]),
    feedback: Joi.string().default(''),
    payout: Joi.array().items(PayoutSchema).default([]),
    vc_claim: Joi.array().items(Joi.string()).default([]),
    payment_created: Joi.boolean().default(false),
    created_at: Joi.string().isoDate().default(''),
    updated_at: Joi.string().isoDate().default(''),
    github_pr: GithubPRSchema.default(null),
    archived: Joi.boolean().default(false),
    associated_job_type: Joi.string().default(''),
    associated_job_id: Joi.string().default(''),
    source: Joi.string().valid('project', 'job').default('project'),
    response_id: Joi.string().default(''),
    response_type: Joi.string().valid('deal').default('deal'),
    mongo_object: Joi.string().default(''),
    discussion_id: Joi.string().default(''),
    payoutids: Joi.array().items(Joi.string()).default([]),
});

export const IExtrasSchema = Joi.object().pattern(Joi.string(), Joi.any());

export const ProjectColumnSchema = Joi.object({
    column_id: Joi.number().required(),
    name: Joi.string().required(),
});

export const ProjectResponseSchema = Joi.object({
    project_id: Joi.string().default(''),
    link_id: Joi.string().required(),
    type: Joi.string().required(),
    project_type: Joi.string().valid('default', 'internal', 'investment').required(),
    title: Joi.string().required(),
    description: Joi.string().default(''),
    visibility: Joi.string().valid('public', 'private').default('public'),
    start_date: Joi.string().isoDate().default(''),
    end_date: Joi.string().isoDate().default(''),
    created_by: Joi.string().required(),
    updated_by: Joi.string().default(''),
    department: Joi.string().default(''),
    columns: Joi.array().items(ProjectColumnSchema).default([]),
    total_col: Joi.number().default(0),
    pinned: Joi.boolean().default(false),
    github_repos: Joi.array().items(Joi.string()).default([]),
    poc_member_id: Joi.string().default(''),
    discord_channel: Joi.string().default(''),
    captain: Joi.string().default(''),
    budget_amount: Joi.number().default(0),
    budget_currency: Joi.string().default(''),
    completed: Joi.boolean().default(false),
    access: Joi.string().default(''),
    task_count: Joi.number().default(0),
    total_jobs_posted: Joi.number().default(0),
    completed_task_count: Joi.number().default(0),
    poc_member: IMemberSchema.optional(),
    captain_member: IMemberSchema.optional(),
    extras: IExtrasSchema.optional(),
    tasks: Joi.array().items(TaskSchema).default([]),
    contributors: Joi.array().items(Joi.string()).default([]),
    contributor_list: Joi.array().items(IMemberSchema).default([]),
    created_at: Joi.string().isoDate().default(''),
    updated_at: Joi.string().isoDate().default(''),
});

export const DAORoleSchema = Joi.object({
    dao_id: Joi.string().required(),
    role_id: Joi.string().required(),
    name: Joi.string().required(),
    discord_role_id: Joi.string().required(),
    created_at: Joi.string().isoDate().default(''),
    updated_at: Joi.string().isoDate().default(''),
});

export const TMemberSchema = Joi.object({
    member_id: Joi.string().required(),
    username: Joi.string().required(),
    profile_picture: Joi.string().default(''),
    name: Joi.string().default(''),
    present_role: Joi.string().default(''),
    created_at: Joi.string().isoDate().default(''),
});

export const TeamMemberResponseSchema = Joi.object({
    member: TMemberSchema.required(),
    open_task: Joi.number().required(),
    closed_task: Joi.number().required(),
    projects: Joi.array().items(ProjectResponseSchema).default([]),
    role: Joi.array().items(DAORoleSchema).default([]),
    last_activity: Joi.any().required(),
    skills: Joi.array().items(Joi.string()).default([]),
    member_since: Joi.string().isoDate().default(''),
});

export const RolesSchema = Joi.object({
    dao_id: Joi.string().required(),
    role_id: Joi.string().required(),
    name: Joi.string().required(),
    discord_role_id: Joi.string().required(),
    created_at: Joi.string().isoDate().default(''),
    updated_at: Joi.string().isoDate().default(''),
});

export const GetRolesResponseSchema = Joi.object({
    message: Joi.string().default(''),
    data: Joi.object({
        roles: Joi.array().items(RolesSchema).default([]),
    }).default({ roles: [] }),
});

export const DepartmentSchema = Joi.object({
    department_id: Joi.string().required(),
    dao_id: Joi.string().required(),
    name: Joi.string().required(),
    created_at: Joi.string().isoDate().default(''),
});

export const GetDepartmentByDaoIdResponseSchema = Joi.object({
    message: Joi.string().default(''),
    data: Joi.array().items(DepartmentSchema).default([]),
    error: Joi.string().default(''),
});

export const FavouriteDAOResponseSchema = Joi.object({
    favourite_id: Joi.string().required(),
    dao_id: Joi.string().required(),
    member_id: Joi.string().required(),
    created_at: Joi.string().isoDate().default(''),
    name: Joi.string().required(),
    profile_picture: Joi.string().default(''),
});

export const FavouriteDaoResSchema = Joi.object({
    message: Joi.string().default(''),
    error: Joi.any().default(null),
    data: Joi.object({
        favourite_list: Joi.array().items(FavouriteDAOResponseSchema).default([]),
    }).default({ favourite_list: [] }),
});

export const TokenSchema = Joi.object({
    id: Joi.number().required(),
    dao_id: Joi.string().required(),
    ticker: Joi.string().required(),
    contract_address: Joi.string().required(),
    average_time_held: Joi.string().required(),
    holders: Joi.number().required(),
    created_at: Joi.string().isoDate().default(''),
    updated_at: Joi.string().isoDate().default(''),
});

export const GetTokenResSchema = Joi.object({
    message: Joi.string().default(''),
    data: Joi.object({
        tokens: Joi.array().items(TokenSchema).default([]),
    }).default({ tokens: [] }),
    error: Joi.any().default(null),
});
