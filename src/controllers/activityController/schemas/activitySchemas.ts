import { ActivityEnums } from '@samudai_xyz/gateway-consumer-types';
import Joi from 'joi';

export const ActionTypeSchema = Joi.string().valid(...Object.values(ActivityEnums.ActionType));
export const VisibilitySchema = Joi.string().valid(...Object.values(ActivityEnums.Visibility));

export const ActivitySchema = Joi.object({
    dao_id: Joi.string().required(),
    member_id: Joi.string().required(),
    project_id: Joi.string().default(''),
    task_id: Joi.string().default(''),
    subtask_id: Joi.string().default(''),
    discussion_id: Joi.string().default(''),
    job_id: Joi.string().default(''),
    payment_id: Joi.string().default(''),
    bounty_id: Joi.string().default(''),
    action_type: ActionTypeSchema.required(),
    visibility: VisibilitySchema.required(),
    member: Joi.object({
        username: Joi.string().required(),
        profile_picture: Joi.string().default(''),
    }).required(),
    dao: Joi.object({
        dao_name: Joi.string().required(),
        profile_picture: Joi.string().default(''),
    }).required(),
    project: Joi.object({
        project_name: Joi.string().default(''),
    }).optional(),
    task: Joi.object({
        task_name: Joi.string().default(''),
    }).optional(),
    subtask: Joi.object({
        subtask_name: Joi.string().default(''),
    }).optional(),
    action: Joi.object({
        message: Joi.string().required(),
    }).required(),
    metadata: Joi.object().pattern(Joi.string(), Joi.any()).default({}),
    timestamp_property: Joi.any().required(),
});

export const activityResponseSchema = Joi.object({
    message: Joi.string().default(''),
    data: Joi.array().items(ActivitySchema).default([]),
});

const itemsSchemaDao = Joi.object(
    Object.fromEntries(Object.values(ActivityEnums.DAOItems).map((item) => [item, Joi.boolean().default(false)]))
);

export const getDaoProgressResponseSchema = Joi.object({
    message: Joi.string().default(''),
    data: Joi.object({
        items: itemsSchemaDao,
    }).default({}),
    error: Joi.string().default(''),
});

const itemsSchemaContributor = Joi.object(
    Object.fromEntries(
        Object.values(ActivityEnums.ContributorItems).map((item) => [item, Joi.boolean().default(false)])
    )
);

export const getContributorProgressResponseSchema = Joi.object({
    message: Joi.string().default(''),
    data: Joi.object({
        items: itemsSchemaContributor,
    }).default({}),
    error: Joi.string().default(''),
});
