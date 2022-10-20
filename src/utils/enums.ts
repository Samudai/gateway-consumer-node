export enum WalletType {
    ETH = 0,
    SOL = 1,
}

export enum ProfilePicture {
    'Photo',
    'NFT',
}

export enum OnboardingFlowStep {
    'LOGIN' = 'LOGIN',
    'TYPE_OF_MEMBER' = 'TYPE_OF_MEMBER',
    'INTEGRATIONS' = 'INTEGRATIONS',
    'PROFILE_PICTURE_USERNAME' = 'PROFILE_PICTURE_USERNAME',
    'PORTFOLIO_LINKS' = 'PORTFOLIO_LINKS',
    'ONBOARDING_COMPLETE' = 'ONBOARDING_COMPLETE',
}

export const OnboardingFlow = [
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
