import Joi from 'joi';

export const TagsTypeEnum = ['dao', 'contributor'];

export const MostActiveResponseSchema = Joi.object({
    _id: Joi.string().required(),
    type: Joi.string()
        .valid(...TagsTypeEnum)
        .required(),
    link_id: Joi.string().required(),
    count: Joi.number().required(),
    timestamp_property: Joi.string().required(),
});

export const MostViewedResponseSchema = Joi.object({
    _id: Joi.string().required(),
    type: Joi.string()
        .valid(...TagsTypeEnum)
        .required(),
    link_id: Joi.string().required(),
    views: Joi.number().required(),
    date: Joi.string().isoDate().required(),
});
