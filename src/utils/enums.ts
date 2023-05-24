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
    'TRIAL_DASHBOARD' = 'TRIAL_DASHBOARD',
    'CONNECT_DISCORD' = 'CONNECT_DISCORD'
}

export enum DAOOnboardingFlowStep {
    'LOGIN' = 'LOGIN',
    'TYPE_OF_MEMBER' = 'TYPE_OF_MEMBER',
    'TRIAL_DASHBOARD' = 'TRIAL_DASHBOARD',
    'CONNECT_DISCORD' = 'CONNECT_DISCORD',
    'BOT_ADDED' = 'BOT_ADDED'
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
        name: 'trial_dashboard',
    },
    {
        step: 4,
        name: 'connect_discord',
    }
];

export const DAOOnboardingFlow = [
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
    name: 'trial_dashboard',
},
    {
    step: 4,
    name: 'connect_discord',
},
{
    step: 5,
    name: 'discord_bot_added',
}
];


// export const MemberIntegrations = ['discord', 'gcal', 'github', 'notion'];

// export const AdminIntegrations = ['discord', 'github', 'notion'];

// export const DAOIntegrations = ['gcal', 'gnosis', 'snapshot'];
