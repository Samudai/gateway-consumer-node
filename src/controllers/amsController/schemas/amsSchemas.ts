import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import Joi from 'joi';

export const AccessTypeSchema = Joi.string().valid(...Object.values(AccessEnums.AccessType));

export const IMemberSchema = Joi.object({
    member_id: Joi.string().required(),
    username: Joi.string().required(),
    profile_picture: Joi.string().default(''),
    name: Joi.string().default(''),
});

export const DAOAccessResponseSchema = Joi.object({
    id: Joi.string().required(),
    dao_id: Joi.string().required(),
    access: AccessTypeSchema.required(),
    members: Joi.array().items(IMemberSchema).default([]),
    roles: Joi.array().items(Joi.string()).default([]),
    created_at: Joi.string().isoDate().default(''),
    updated_at: Joi.string().isoDate().default(''),
});

export const ProjectAccessTypeSchema = Joi.string().valid(...Object.values(AccessEnums.ProjectAccessType));

export const ProjectAccessResponseSchema = Joi.object({
    id: Joi.string().default(''),
    project_id: Joi.string().required(),
    access: ProjectAccessTypeSchema.required(),
    members: Joi.array().items(IMemberSchema).default([]),
    roles: Joi.array().items(Joi.string()).default([]),
    invite_link: Joi.string().required(),
    created_at: Joi.string().isoDate().default(''),
    updated_at: Joi.string().isoDate().default(''),
});

export const ProjectAccessSchema = Joi.object({
    id: Joi.string().default(''),
    project_id: Joi.string().required(),
    access: ProjectAccessTypeSchema.required(),
    members: Joi.array().items(Joi.string()).default([]),
    roles: Joi.array().items(Joi.string()).default([]),
    invite_link: Joi.string().required(),
    created_at: Joi.string().isoDate().default(''),
    updated_at: Joi.string().isoDate().default(''),
});
