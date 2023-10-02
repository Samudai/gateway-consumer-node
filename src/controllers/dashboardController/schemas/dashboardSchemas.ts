import Joi from 'joi';

export const WidgetListEnum = [
    'AboutDao',
    'ExpectedEvents',
    'Calendar',
    'Reviews',
    'Projects',
    'Twitter',
    'RecentActivity',
    'ContributorProfiles',
    'MonthlyPlan',
    'TotalBalance',
    'Portfolio',
    'Notifications',
    'Discussions',
    'Transactions',
    'Chart',
    'Proposals',
    'Blogs',
    'Tokens',
    'DealPipeline',
    'Links',
];

export const IWidgetSchema = Joi.object({
    id: Joi.string()
        .valid(...WidgetListEnum)
        .required(),
    name: Joi.string().required(),
    draggable: Joi.boolean().required(),
    active: Joi.boolean().required(),
    row_id: Joi.number().required(),
    col_id: Joi.number().required(),
    order: Joi.number().required(),
    popup_id: Joi.number().required(),
    dashboard_widget_id: Joi.number().optional(),
    dashboard_id: Joi.number().optional(),
});

export const DashboardSchema = Joi.object({
    dashboard_id: Joi.string().required(),
    dao_id: Joi.string().required(),
    dashboard_name: Joi.string().required(),
    description: Joi.string().required(),
    default: Joi.boolean().required(),
    visibility: Joi.string().required(),
    widgets: Joi.array().items(IWidgetSchema).required(),
    created_at: Joi.string().isoDate().default(''),
    updated_at: Joi.string().isoDate().default(''),
});

export const DashboardIdResponseSchema = Joi.object({
    message: Joi.string().default(''),
    error: Joi.any().default(null),
    data: Joi.object({
        dashboards: Joi.array().items(DashboardSchema).default([]),
    }).default({ dashboards: [] }),
});
