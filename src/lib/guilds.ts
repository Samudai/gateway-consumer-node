import { Guilds, GuildInfo, MemberGuilds } from '../utils/types';
import axios from 'axios';
import { getNextStepForDAO } from './nextstep';

export const getGuildsWithSteps = async (member_id: string) => {
    let memberGuilds: MemberGuilds = {};

    const guilds: Guilds[] = [
        {
            id: '505562138518224906',
            name: 'ZΞD RUN',
            icon: 'a_f8184e5f705583814ca57f8b25752d95',
            owner: false,
            permissions: 36768768,
            features: [
                'DISCOVERABLE',
                'PRIVATE_THREADS',
                'TEXT_IN_VOICE_ENABLED',
                'NEWS',
                'ROLE_ICONS',
                'SEVEN_DAY_THREAD_ARCHIVE',
                'ANIMATED_BANNER',
                'PREVIEW_ENABLED',
                'INVITE_SPLASH',
                'THREADS_ENABLED',
                'ENABLED_DISCOVERABLE_BEFORE',
                'COMMUNITY',
                'THREE_DAY_THREAD_ARCHIVE',
                'AUTO_MODERATION',
                'VANITY_URL',
                'MEMBER_VERIFICATION_GATE_ENABLED',
                'NEW_THREAD_PERMISSIONS',
                'BANNER',
                'ANIMATED_ICON',
                'MEMBER_PROFILES',
            ],
            permissions_new: '6479219712',
        },
        {
            id: '864800364960546836',
            name: 'Solana India',
            icon: '4184d05a9c77f546ea6de5e78a9a0ca5',
            owner: false,
            permissions: 104189504,
            features: ['NEW_THREAD_PERMISSIONS', 'TEXT_IN_VOICE_ENABLED'],
            permissions_new: '1069551046208',
        },
        {
            id: '1033320801212039209',
            name: "yathishram_'s server",
            icon: null,
            owner: true,
            permissions: 2147483647,
            features: [],
            permissions_new: '4398046511103',
        },
    ];

    const guildsInfo: GuildInfo[] = guilds.map((guild) => {
        return {
            label: guild.name,
            value: guild.id,
        };
    });

    // map

    for (const guild of guilds) {
        const daoInfo = await axios.get(`${process.env.SERVICE_DAO}/dao/byguildid/${guild.id}`);
        if (daoInfo.data.dao) {
            if (daoInfo.data.dao.onboarding) {
                memberGuilds[guild.id] = {
                    id: guild.id,
                    name: guild.name,
                    dao_id: daoInfo.data.dao.dao_id,
                    isOnboarded: true,
                    onboardingIntegration: null,
                    onboardingData: null,
                };
            } else {
                const { nextStep, onboardingData, onboardingIntegration } = await getNextStepForDAO(
                    daoInfo.data.dao.dao_id
                );
                memberGuilds[guild.id] = {
                    id: guild.id,
                    name: guild.name,
                    dao_id: daoInfo.data.dao.dao_id,
                    isOnboarded: false,
                    onboardingIntegration: onboardingIntegration,
                    onboardingData: onboardingData,
                    goTo: nextStep,
                };
            }
        } else {
            memberGuilds[guild.id] = {
                id: guild.id,
                name: guild.name,
                isOnboarded: false,
                onboardingIntegration: null,
                onboardingData: null,
            };
        }
    }

    return {
        guildsInfo: guildsInfo,
        memberGuilds: memberGuilds,
    };
};
