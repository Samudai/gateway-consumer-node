export enum WalletType {
    ETH = 0,
    SOL = 1,
}

export enum ProfilePicture {
    'Photo',
    'NFT',
}

export enum MemberOnboardingFlowStep {
    'LOGIN' = 'LOGIN',
    'TYPE_OF_MEMBER' = 'TYPE_OF_MEMBER',
    'INTEGRATIONS' = 'INTEGRATIONS',
    'PROFILE_PICTURE_USERNAME' = 'PROFILE_PICTURE_USERNAME',
    'PORTFOLIO_LINKS' = 'PORTFOLIO_LINKS',
    'ONBOARDING_COMPLETE' = 'ONBOARDING_COMPLETE',
}

export enum AdminOnboardingFlowStep {
    'LOGIN' = 'LOGIN',
    'TYPE_OF_MEMBER' = 'TYPE_OF_MEMBER',
    'INTEGRATIONS' = 'INTEGRATIONS',
    'ONBOARDING_COMPLETE' = 'ONBOARDING_COMPLETE',
}

export enum DAOOnboardingFlowStep {
    'BOT_ADDED' = 'BOT_ADDED',
    'INTEGRATIONS' = 'INTEGRATIONS',
    'DEPARTMENTS' = 'DEPARTMENTS',
    'ONBOARDING_COMPLETE' = 'ONBOARDING_COMPLETE',
}

export const MemberOnboardingFlow = [
    {
        step: 1,
        name: 'login',
    },
    {
        step: 2,
        name: 'type_of_member',
    },
    {
        step: 3,
        name: 'integrations',
    },
    {
        step: 4,
        name: 'profile_picture_username',
    },
    {
        step: 5,
        name: 'portfolio_links',
    },
    {
        step: 6,
        name: 'onboarding_complete',
    },
];

export const AdminOnboardingFlow = [
    {
        step: 1,
        name: 'login',
    },
    {
        step: 2,
        name: 'type_of_member',
    },
    {
        step: 3,
        name: 'integrations',
    },
    {
        step: 4,
        name: 'onboarding_complete',
    },
];

export const DAOOnboardingFlow = [
    {
        step: 1,
        name: 'discord_bot_added',
    },
    {
        step: 2,
        name: 'integrations',
    },
    {
        step: 3,
        name: 'departments',
    },
    {
        step: 4,
        name: 'onboarding_complete',
    },
];

export const MemberIntegrations = ['discord', 'gcal', 'github', 'notion'];

export const AdminIntegrations = ['discord', 'github', 'notion'];

export const DAOIntegrations = ['gcal', 'gnosis', 'snapshot'];
