import { FormType, QuestionType } from './enums';

/**
 * Form Type
 * @typedef {Form} Form
 *
 */
export type Form = {
    form_id: string;
    dao_id: string;
    type: FormType;
    questions: Question[];
    created_by: string;
    updated_by?: string;

    created_at?: string;
    updated_at?: string;
};

/**
 * Question Type
 * @typedef {Question} Question
 *
 */
export type Question = {
    question: string;
    type: QuestionType;
    select: string[];
};

/**
 * FormResponse Type
 * @typedef {FormResponse} FormResponse
 *
 */
export type FormResponse = {
    response_id: string;
    form_id: string;
    wallet: string;
    responses: Response[];

    created_at?: string;
};

/**
 * Response Type
 * @typedef {Response} Response
 *
 */
export type Response = {
    question: string;
    type: QuestionType;
    select: string[];
    answer: string[];
    attachment: string;
};
