import axios from 'axios';
import {
    AdminIntegrations,
    AdminOnboardingFlow,
    AdminOnboardingFlowStep,
    DAOIntegrations,
    DAOOnboardingFlow,
    DAOOnboardingFlowStep,
    MemberIntegrations,
    MemberOnboardingFlow,
    MemberOnboardingFlowStep,
} from '../utils/enums';
import { GuildInfo, MemberGuilds } from '../utils/types';
import { getGuildsWithSteps } from './guilds';
import { getKeysFromArrayofObjects } from './utils';

export const getNextStepForMember = async (member_id: string) => {
    try {
        //Get onboarding step
        let nextStep;
        let memberOnboardingIntegration: { [key: string]: boolean }[] = [];
        let discord_bot = null;
        let guildInfoResponse: GuildInfo[] = [];
        let memberGuildsResponse: MemberGuilds = {};

        const onboardingStep = await axios.get(`${process.env.SERVICE_ACTIVITY}/onboarding/get/${member_id}`);

        let onboardingStepValue = onboardingStep.data.data.steps.length;

        const member_type = onboardingStep.data.data.steps[1] ? onboardingStep.data.data.steps[1].value[0].user : null;
        //console.log('Member Type', member_type);
        if (member_type && member_type === 'contributor') {
            console;
            if (
                onboardingStep.data.data.steps[onboardingStepValue - 1].step_id ===
                    MemberOnboardingFlowStep.INTEGRATIONS &&
                onboardingStep.data.data.steps[onboardingStepValue - 1].value.length !== MemberIntegrations.length
            ) {
                onboardingStepValue = onboardingStepValue - 1;

                const integrations = getKeysFromArrayofObjects(
                    onboardingStep.data.data.steps[onboardingStepValue].value
                );

                integrations.map((integration) => {
                    memberOnboardingIntegration.push({
                        [integration]: true,
                    });
                });
            } else {
                onboardingStepValue = onboardingStep.data.data.steps.length;
            }
            nextStep = MemberOnboardingFlow[onboardingStepValue];
        } else if (member_type && member_type === 'admin') {
            if (
                onboardingStep.data.data.steps[onboardingStepValue - 1].step_id ===
                    AdminOnboardingFlowStep.INTEGRATIONS &&
                onboardingStep.data.data.steps[onboardingStepValue - 1].value.length !== AdminIntegrations.length
            ) {
                onboardingStepValue = onboardingStepValue - 1;

                const integrations = getKeysFromArrayofObjects(
                    onboardingStep.data.data.steps[onboardingStepValue].value
                );
                integrations.map((integration) => {
                    memberOnboardingIntegration.push({
                        [integration]: true,
                    });
                });

                const { guildsInfo, memberGuilds } = await getGuildsWithSteps(member_id);
                guildInfoResponse = guildsInfo;
                memberGuildsResponse = memberGuilds;

                Object.keys(memberGuildsResponse).map((guild) => {
                    if (memberGuildsResponse[guild].onboardingIntegration) {
                        memberGuildsResponse[guild].onboardingIntegration.push(...memberOnboardingIntegration);
                    } else {
                        memberGuildsResponse[guild].onboardingIntegration = memberOnboardingIntegration;
                    }
                });
            } else {
                onboardingStepValue = onboardingStep.data.data.steps.length;
            }
            nextStep = AdminOnboardingFlow[onboardingStepValue];
        } else {
            nextStep = MemberOnboardingFlow[onboardingStepValue];
        }

        return {
            nextStep: nextStep,
            onboardingData: onboardingStep.data.data,
            onboardingIntegration: memberOnboardingIntegration,
            member_type: member_type,
            guildInfoResponse: guildInfoResponse,
            memberGuildsResponse: memberGuildsResponse,
        };
    } catch (err: any) {
        return err;
    }
};

export const getNextStepForDAO = async (dao_id: string) => {
    try {
        let nextStep;
        let onboardingIntegration: { [key: string]: boolean }[] = [];
        const onboardingStep = await axios.get(`${process.env.SERVICE_ACTIVITY}/onboarding/get/${dao_id}`);

        let onboardingStepValue = onboardingStep.data.data.steps.length;

        if (
            onboardingStep.data.data.steps[onboardingStepValue - 1].step_id === DAOOnboardingFlowStep.INTEGRATIONS ||
            onboardingStep.data.data.steps[onboardingStepValue - 1].value.length !== DAOIntegrations.length
        ) {
            onboardingStepValue = onboardingStepValue - 1;

            const integrations = getKeysFromArrayofObjects(onboardingStep.data.data.steps[onboardingStepValue].value);
            integrations.map((integration) => {
                onboardingIntegration.push({
                    [integration]: true,
                });
            });
            onboardingIntegration.push({
                'discord bot': true,
            });
        } else {
            onboardingStepValue = onboardingStep.data.data.steps.length;
        }
        nextStep = DAOOnboardingFlow[onboardingStepValue];

        return {
            nextStep: nextStep,
            onboardingData: onboardingStep.data.data,
            onboardingIntegration: onboardingIntegration,
        };
    } catch (err: any) {
        return err;
    }
};
