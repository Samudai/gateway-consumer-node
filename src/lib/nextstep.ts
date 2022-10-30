import axios from 'axios';
import {
    AdminIntegrations,
    AdminOnboardingFlow,
    AdminOnboardingFlowStep,
    MemberIntegrations,
    MemberOnboardingFlow,
    MemberOnboardingFlowStep,
} from '../utils/enums';
import { getKeysFromArrayofObjects } from './utils';

export const getNextStep = async (member_id: string) => {
    try {
        //Get onboarding step
        let nextStep;
        let onboardingIntegration: { [key: string]: boolean }[] = [];
        let discord_bot = null;
        const onboardingStep = await axios.get(`${process.env.SERVICE_ACTIVITY}/onboarding/member/get/${member_id}`);

        let onboardingStepValue = onboardingStep.data.data.steps.length;

        const member_type = onboardingStep.data.data.steps[1] ? onboardingStep.data.data.steps[1].value[0].user : null;
        console.log('Member Type', member_type);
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
                    onboardingIntegration.push({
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
                    onboardingIntegration.push({
                        [integration]: true,
                    });
                });

                discord_bot = onboardingStep.data.data.steps[onboardingStepValue].value[1];
                discord_bot = discord_bot ? discord_bot['discord bot'] : null;

                //setting value of discord bot to dao_id for admin
            } else {
                onboardingStepValue = onboardingStep.data.data.steps.length;
                if (onboardingStepValue > 2) {
                    discord_bot = onboardingStep.data.data.steps[2].value[1];
                    discord_bot = discord_bot ? discord_bot['discord bot'] : null;
                } else {
                    discord_bot = null;
                }
            }
            nextStep = AdminOnboardingFlow[onboardingStepValue];
        } else {
            nextStep = MemberOnboardingFlow[onboardingStepValue];
        }

        return {
            nextStep: nextStep,
            onboardingData: onboardingStep.data.data,
            onboardingIntegration: onboardingIntegration,
            member_type: member_type,
            discord_bot: discord_bot,
        };
    } catch (err: any) {
        return err;
    }
};
