import Joi from 'joi';

export const GetTagsResponseSchema = Joi.object({
    message: Joi.string().default(''),
    data: Joi.array().items(Joi.string()).default([]),
    error: Joi.string().default(''),
});

export const DiscussionByProposalResSchema = Joi.object({
    message: Joi.string().default(''),
    data: Joi.object({
        discussion_id: Joi.string().required(),
        dao_id: Joi.string().required(),
    }).default({ discussion_id: '', dao_id: '' }),
    error: Joi.string().default(''),
});
