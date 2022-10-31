import { Guilds, GuildInfo, MemberGuilds } from '../utils/types';
import axios from 'axios';
import { getNextStepForDAO } from './nextstep';

export const getGuildsWithSteps = async (guilds: Guilds[]) => {
    let memberGuilds: MemberGuilds = {};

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
