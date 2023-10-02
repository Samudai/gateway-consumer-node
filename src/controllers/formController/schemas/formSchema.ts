import Joi from 'joi';

export const FormTypeEnum = ['deal', 'support', 'onboarding', 'grant'];
export const QuestionTypeEnum = ['text', 'select', 'multi_select', 'attachment'];

export const QuestionSchema = Joi.object({
    question: Joi.string().required(),
    type: Joi.string()
        .valid(...QuestionTypeEnum)
        .required(),
    select: Joi.array().items(Joi.string()).required(),
});

export const FormSchema = Joi.object({
    dao_id: Joi.string().required(),
    form_id: Joi.string().required(),
    type: Joi.string()
        .valid(...FormTypeEnum)
        .required(),
    questions: Joi.array().items(QuestionSchema).required(),
});

export const GetFormResSchema = Joi.object({
    message: Joi.string().default(''),
    error: Joi.any().default(null),
    data: Joi.object({
        form: FormSchema.required(),
    }).default({ form: {} }),
});
