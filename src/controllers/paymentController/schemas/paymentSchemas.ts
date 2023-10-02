import Joi from 'joi';

const errorSchema = Joi.object({
    message: Joi.string().required(),
    error: Joi.string().required(),
}).default({});

const valueSchema = Joi.object({
    amount: Joi.string().required(),
    currency: Joi.string().required(),
    contract_address: Joi.string().required(),
    logo: Joi.string().required(),
    name: Joi.string().required(),
}).default({});

export const daoPaymentObjectSchema = Joi.object({
    id: Joi.string().required(),
    payment_id: Joi.string().required(),
    sender: Joi.string().required(),
    receiver: Joi.string().required(),
    dao: Joi.string().required(),
    amount: Joi.string().required(),
    value: valueSchema,
    currency: Joi.string().required(),
    task_id: Joi.string().required(),
    transaction_hash: Joi.string().required(),
    initiated_at: Joi.string().required(),
    completed_at: Joi.string().allow(null),
    created_at: Joi.string().required(),
    updated_at: Joi.string().allow(null),
    payment_type: Joi.string().required(),
    created_by: Joi.string().required(),
    status: Joi.string().required(),
    chain_id: Joi.number().required(),
}).default({});

export const getPaymentBYDaoResponseSchema = Joi.object({
    message: Joi.string().required(),
    error: errorSchema.optional(),
    data: Joi.array().items(daoPaymentObjectSchema).default([]).optional(),
}).default({});

const providerTypeSchema = Joi.string().valid('wallet', 'gnosis', 'parcel').required();

const providerSchema = Joi.object({
    provider_id: Joi.string().required(),
    id: Joi.number().optional(),
    dao_id: Joi.string().required(),
    name: Joi.string().required(),
    provider_type: providerTypeSchema,
    address: Joi.string().required(),
    chain_id: Joi.number().required(),
    is_default: Joi.boolean().required(),
    created_by: Joi.string().required(),
    created_at: Joi.string().optional(),
    updated_at: Joi.string().optional(),
}).default({});

const providerDataSchema = Joi.object({
    message: Joi.string().required(),
    data: Joi.array().items(providerSchema).default([]),
}).default({});

export const providerResponseSchema = Joi.object({
    message: Joi.string().required(),
    error: errorSchema.optional(),
    data: providerDataSchema.optional(),
}).default({});

const iChainListSchema = Joi.object({
    id: Joi.number().required(),
    network: Joi.string().required(),
    name: Joi.string().required(),
    chain_id: Joi.number().required(),
    type: Joi.string().required(),
    currency: Joi.string().required(),
    value: Joi.string().required(),
}).default({});

export const iChainListResponseSchema = Joi.object({
    message: Joi.string().required(),
    error: errorSchema.optional(),
    data: Joi.array().items(iChainListSchema).default([]).optional(),
}).default({});

const defaultProviderDataSchema = Joi.object({
    id: Joi.string().required(),
    dao_id: Joi.string().required(),
    provider_type: Joi.string().required(),
    address: Joi.string().required(),
    created_by: Joi.string().required(),
    created_at: Joi.string().required(),
    updated_at: Joi.string().allow(null),
    chain_id: Joi.number().required(),
    is_default: Joi.boolean().required(),
    name: Joi.string().required(),
}).default({});

export const getDefaultProviderRequestSchema = Joi.object({
    message: Joi.string().required(),
    data: defaultProviderDataSchema.optional(),
    error: Joi.any().optional(),
}).default({});
