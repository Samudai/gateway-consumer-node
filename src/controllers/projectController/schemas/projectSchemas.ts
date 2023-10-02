import Joi from 'joi';

const metadataSchema = Joi.object().pattern(Joi.string(), Joi.string()).default({});

const projectFileSchema = Joi.object({
    project_file_id: Joi.string().required(),
    folder_id: Joi.string().required(),
    name: Joi.string().required(),
    url: Joi.string().required(),
    metadata: metadataSchema,
    created_at: Joi.string().optional(),
    updated_at: Joi.string().optional(),
}).default({});

const folderResSchema = Joi.object({
    folder_id: Joi.string().required(),
    project_id: Joi.string().required(),
    name: Joi.string().required(),
    description: Joi.string().optional(),
    created_by: Joi.string().optional(),
    updated_by: Joi.string().optional(),
    created_at: Joi.string().optional(),
    updated_at: Joi.string().optional(),
    files: Joi.array().items(projectFileSchema).default([]),
}).default({});

export const getFolderByFIdResSchema = Joi.object({
    message: Joi.string().required(),
    data: folderResSchema.optional(),
    error: Joi.any().optional(),
}).default({});
