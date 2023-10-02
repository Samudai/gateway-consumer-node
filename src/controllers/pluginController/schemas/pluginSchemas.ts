import Joi from 'joi';

export const gitHubReposResSchema = Joi.object({
    message: Joi.string().required(),
    data: Joi.object({
        repos: Joi.array().items(Joi.string()).default([]),
    }).optional(),
    error: Joi.string().optional(),
}).default({});

const pluginDataSchema = Joi.object({
    pluginType: Joi.string().required(),
    connected: Joi.boolean().required(),
    value: Joi.string().optional(),
}).default({});

export const getConnectionResponseSchema = Joi.object({
    message: Joi.string().required(),
    data: Joi.array().items(pluginDataSchema).default([]).optional(),
    error: Joi.string().optional(),
}).default({});
