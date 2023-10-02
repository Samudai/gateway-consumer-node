import Joi from 'joi';

export const UserSchema = Joi.object({
    id: Joi.string().required(),
    bot: Joi.boolean().required(),
    username: Joi.string().required(),
    discriminator: Joi.string().required(),
    avatar: Joi.string().required(),
    created_at: Joi.string().isoDate().default(''),
});

export const EntityMetadataSchema = Joi.object({
    location: Joi.string().default(''),
});

export const DiscordEventSchema = Joi.object({
    entity_metadata: EntityMetadataSchema.required(),
    id: Joi.string().required(),
    guild_id: Joi.string().required(),
    channel_id: Joi.string().required(),
    creator_id: Joi.string().required(),
    name: Joi.string().required(),
    description: Joi.string().required(),
    scheduled_start_timestamp: Joi.string().isoDate().required(),
    scheduled_end_timestamp: Joi.string().isoDate().required(),
    user_count: Joi.number().required(),
    image: Joi.string().required(),
    users: Joi.array().items(UserSchema).required(),
});

export const DiscordEventsResSchema = Joi.object({
    message: Joi.string().default(''),
    error: Joi.any().default(null),
    data: Joi.array().items(DiscordEventSchema).default([]),
});
