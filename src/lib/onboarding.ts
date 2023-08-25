import axios from 'axios';
import { DAOEnums, ProjectEnums, Project, ConnectionRequest, Onboarding } from '@samudai_xyz/gateway-consumer-types';

export const completeOnboarding = async (onboarding: Onboarding) => {
    try {
        const onBoardingResult = await axios.post(`${process.env.SERVICE_MEMBER}/onboarding/update`, {
            onboarding,
        });

        const project: Project = {
            link_id: onboarding.member_id,
            type: ProjectEnums.LinkType.MEMBER,
            project_type: ProjectEnums.ProjectType.INTERNAL,
            title: 'My Project',
            description: 'My Personal Project Board',
            visibility: ProjectEnums.Visibility.PRIVATE,
            created_by: onboarding.member_id,
            completed: false,
            pinned: true,
        };

        const projectResult = await axios.post(`${process.env.SERVICE_PROJECT}/project/create`, {
            project,
        });

        const project_id = projectResult.data.project_id;

        const senderIds = process.env.DEFAULT_CONNECTION_MEMBERS?.split(',');

        if (senderIds) {
            await Promise.all(
                senderIds.map(async (senderId) => {
                    const connection: ConnectionRequest = {
                        sender_id: senderId,
                        receiver_id: onboarding.member_id,
                        message: "Let's Connect and Embark on an Exciting Journey!",
                        status: DAOEnums.InviteStatus.PENDING,
                    };

                    const result = await axios.post(`${process.env.SERVICE_MEMBER}/connection/create`, {
                        connection: connection,
                    });

                    return result.data;
                })
            );
        }

        const deleteOnboarding = await axios.delete(
            `${process.env.SERVICE_ACTIVITY}/onboarding/delete/${onboarding.member_id}`
        );

        return {
            data: {
                onboarding,
                project_id,
            },
        };
    } catch (err) {
        return err;
    }
};
