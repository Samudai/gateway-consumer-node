import Joi from 'joi';

const answersSchema = Joi.object().pattern(Joi.number(), Joi.any()).default({});
const memberSocialSchema = Joi.object().pattern(Joi.string(), Joi.string()).default({});
const metadataSchema = Joi.object().pattern(Joi.string(), Joi.any()).default({});
const questionsSchema = Joi.object().pattern(Joi.number(), Joi.string()).default({});

const payoutCurrencySchema = Joi.object({
    currency: Joi.string().required(),
    symbol: Joi.string().default(''),
    balance: Joi.string().required(),
    token_address: Joi.string().required(),
    name: Joi.string().required(),
    decimal: Joi.number().required(),
    logo_uri: Joi.string().required(),
}).default({});

const jobPayoutSchema = Joi.object({
    payout_id: Joi.string().required(),
    name: Joi.string().required(),
    link_type: Joi.string().required(),
    link_id: Joi.string().required(),
    member_id: Joi.string().default(''),
    provider_id: Joi.string().required(),
    receiver_address: Joi.string().default(''),
    payout_amount: Joi.number().required(),
    payout_currency: payoutCurrencySchema,
    token_address: Joi.string().default(''),
    completed: Joi.boolean().required(),
    provider_exists: Joi.boolean().default(false),
    status: Joi.string().valid('unassigned', 'moved_to_project', 'completed').required(),
    created_at: Joi.string().default(''),
    updated_at: Joi.string().default(''),
    rank: Joi.number().default(0),
}).default({});

const memberDiscordSchema = Joi.object({
    discord_user_id: Joi.string().required(),
    username: Joi.string().required(),
    avatar: Joi.string().required(),
    discriminator: Joi.string().required(),
    public_flags: Joi.number().required(),
    flags: Joi.number().required(),
    banner: Joi.string().default(''),
    banner_color: Joi.string().default(''),
    accent_color: Joi.number().default(0),
    locale: Joi.string().required(),
    mfa_enabled: Joi.boolean().required(),
    email: Joi.string().required(),
    verified: Joi.boolean().required(),
}).default({});

const walletViewSchema = Joi.object({
    wallet_id: Joi.string().required(),
    wallet_address: Joi.string().required(),
    chain_id: Joi.string().required(),
    default: Joi.boolean().required(),
}).default({});

const daoWorkedSchema = Joi.object({
    name: Joi.string().required(),
    profile_picture: Joi.string().required(),
}).default({});

const iMemberSchema = Joi.object({
    member_id: Joi.string().required(),
    username: Joi.string().required(),
    profile_picture: Joi.string().default(''),
    name: Joi.string().default(''),
}).default({});

const jobFileResponseSchema = Joi.object({
    job_file_id: Joi.string().required(),
    name: Joi.string().required(),
    url: Joi.string().required(),
    metadata: metadataSchema,
    created_at: Joi.string().default(''),
}).default({});

const opportunityResponseSchema = Joi.object({
    job_id: Joi.string().required(),
    dao_id: Joi.string().required(),
    dao_name: Joi.string().required(),
    type: Joi.string().valid('project', 'task').required(),
    title: Joi.string().required(),
    description: Joi.string().required(),
    description_raw: Joi.string().required(),
    created_by: iMemberSchema,
    updated_by: iMemberSchema,
    visibility: Joi.string().valid('public', 'private').required(),
    status: Joi.string().valid('open', 'closed', 'draft', 'archived').required(),
    req_people_count: Joi.number().required(),
    start_date: Joi.string().default(''),
    end_date: Joi.string().default(''),
    payout: Joi.array().items(jobPayoutSchema).default([]),
    project_id: Joi.string().required(),
    project_name: Joi.string().required(),
    task_id: Joi.string().default(''),
    task_name: Joi.string().required(),
    subtask_id: Joi.string().default(''),
    subtask_name: Joi.string().required(),
    github: Joi.string().default(''),
    poc_member: iMemberSchema,
    questions: questionsSchema,
    captain: Joi.boolean().required(),
    department: Joi.string().default(''),
    total_applicant_count: Joi.number().required(),
    skills: Joi.array().items(Joi.string()).default([]),
    tags: Joi.array().items(Joi.string()).default([]),
    experience: Joi.number().required(),
    open_to: Joi.array().items(Joi.string().valid('DAOs', 'DAO Members', 'Captains', 'Contributors')).default([]),
    job_format: Joi.string().valid('Full Time', 'Remote', 'Freelance').required(),
    transaction_count: Joi.number().required(),
    accepted_applicants: Joi.number().required(),
    files: Joi.array().items(jobFileResponseSchema).default([]),
    created_at: Joi.string().default(''),
    updated_at: Joi.string().default(''),
}).default({});

const featuredProjectsSchema = Joi.object({
    url: Joi.string().required(),
    about: Joi.string().default(''),
}).default({});

const memberResponseSchema = Joi.object({
    member_id: Joi.string().required(),
    username: Joi.string().required(),
    did: Joi.string().required(),
    present_role: Joi.string().required(),
    open_for_opportunity: Joi.boolean().required(),
    captain: Joi.boolean().required(),
    name: Joi.string().default(''),
    email: Joi.string().default(''),
    about: Joi.string().default(''),
    domain_tags_for_work: Joi.array().items(Joi.string()).default([]),
    currency: Joi.string().required(),
    hourly_rate: Joi.string().required(),
    skills: Joi.array().items(Joi.string()).default([]),
    featured_projects: Joi.array().items(featuredProjectsSchema).default([]),
    profile_picture: Joi.string().default(''),
    socials: memberSocialSchema,
    invite: Joi.string().valid('revoked', 'pending', 'accepted', 'declined').default(''),
    message: Joi.string().default(''),
    ceramic_stream: Joi.string().default(''),
    subdomain: Joi.string().default(''),
    tags: Joi.array().items(Joi.string()).default([]),
    discord: memberDiscordSchema,
    wallets: Joi.array().items(walletViewSchema).default([]),
    default_wallet_address: Joi.string().required(),
    dao_worked_profile_pictures: Joi.array().items(Joi.string()).default([]),
    dao_worked_count: Joi.number().required(),
    dao_worked_with: Joi.array().items(daoWorkedSchema).default([]),
    overdue_tasks: Joi.number().required(),
    ongoing_tasks: Joi.number().required(),
    total_tasks_taken: Joi.number().required(),
    pending_admin_reviews: Joi.number().required(),
    closed_task: Joi.number().required(),
    isconnection: Joi.string().default(''),
    invite_code: Joi.string().default(''),
    invite_count: Joi.number().required(),
    created_at: Joi.string().default(''),
    updated_at: Joi.string().default(''),
}).default({});

const applicantSchema = Joi.object({
    applicant_id: Joi.string().required(),
    job_id: Joi.string().required(),
    member_id: Joi.string().required(),
    clan_id: Joi.string().required(),
    answers: answersSchema,
    status: Joi.string().valid('applied', 'accepted', 'rejected').required(),
    application: Joi.string().required(),
    member_details: memberResponseSchema,
    job_details: opportunityResponseSchema,
    updated_by: Joi.string().default(''),
    created_at: Joi.string().default(''),
    updated_at: Joi.string().default(''),
}).default({});

export const getApplicantsByIdResponseSchema = Joi.object({
    message: Joi.string().required(),
    data: Joi.object({
        applicants: Joi.object({
            members: Joi.array().items(applicantSchema).default([]),
        }),
    }),
}).default({});

const visibilitySchema = Joi.string().valid('public', 'private').required();
const jobStatusSchema = Joi.string().valid('open', 'closed', 'draft', 'archived').required();

const bountyResponseSchema = Joi.object({
    bounty_id: Joi.string().required(),
    dao_id: Joi.string().required(),
    dao_name: Joi.string().required(),
    project_id: Joi.string().default(''),
    project_name: Joi.string().required(),
    title: Joi.string().required(),
    description: Joi.string().default(''),
    description_raw: Joi.string().default(''),
    winner_count: Joi.number().required(),
    created_by: iMemberSchema,
    visibility: visibilitySchema,
    status: jobStatusSchema,
    task_id: Joi.string().required(),
    task_name: Joi.string().required(),
    subtask_id: Joi.string().required(),
    subtask_name: Joi.string().required(),
    start_date: Joi.string().default(''),
    end_date: Joi.string().default(''),
    payout: Joi.array().items(jobPayoutSchema).default([]),
    req_people_count: Joi.number().default(0),
    total_applicant_count: Joi.number().required(),
    poc_member: iMemberSchema,
    department: Joi.string().default(''),
    tags: Joi.array().items(Joi.string()).default([]),
    skills: Joi.array().items(Joi.string()).default([]),
    updated_by: iMemberSchema,
    files: Joi.array().items(jobFileResponseSchema).default([]),
    created_at: Joi.string().default(''),
    updated_at: Joi.string().default(''),
}).default({});

export const getBountyByIdResponseSchema = Joi.object({
    message: Joi.string().required(),
    data: Joi.object({
        bounty: bountyResponseSchema,
    }),
}).default({});

export const getOpportunityByIdResponseSchema = Joi.object({
    message: Joi.string().required(),
    data: Joi.object({
        opportunity: opportunityResponseSchema,
    }),
}).default({});

export const getSkillsForJobSchema = Joi.object({
    message: Joi.string().required(),
    data: Joi.object({
        skills: Joi.array().items(Joi.string()).default([]),
    }),
}).default({});

const applicantStatusTypeSchema = Joi.string().valid('applied', 'accepted', 'rejected').required();

const submissionSchema = Joi.object({
    submission_id: Joi.string().required(),
    bounty_id: Joi.string().required(),
    member_id: Joi.string().default(''),
    clan_id: Joi.string().default(''),
    submission: Joi.string().required(),
    file: Joi.string().required(),
    status: applicantStatusTypeSchema,
    rank: Joi.number().required(),
    feedback: Joi.string().required(),
    member_details: memberResponseSchema,
    bounty_details: bountyResponseSchema,
    created_at: Joi.string().default(''),
    updated_at: Joi.string().default(''),
}).default({});

export const getSubmissionsByIdResponseSchema = Joi.object({
    message: Joi.string().required(),
    data: Joi.object({
        submissions: Joi.object({
            clans: Joi.array().items(submissionSchema).default([]),
        }),
    }),
}).default({});

export const getSubmissionsByMemberIdResponseSchema = Joi.object({
    message: Joi.string().required(),
    data: Joi.object({
        submissions: Joi.array().items(submissionSchema).default([]),
    }),
}).default({});

export const getAllTagsResponseSchema = Joi.object({
    message: Joi.string().required(),
    error: Joi.any().optional(),
    data: Joi.object({
        tags: Joi.array().items(Joi.string()).default([]),
    }).optional(),
}).default({});
