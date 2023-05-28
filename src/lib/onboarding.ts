import axios from 'axios';
import { Onboarding } from '../controllers/memberController/utils/types';
import { Project } from '../controllers/projectController/utils/types';
import { LinkType, Visibility, ProjectType } from '../controllers/projectController/utils/enums';


export const completeOnboarding = async (onboarding : Onboarding) => {
    try {
        const onBoardingResult = await axios.post(`${process.env.SERVICE_MEMBER}/onboarding/update`, {
            onboarding,
        });

        const project: Project = {
            link_id: onboarding.member_id,
            type: LinkType.MEMBER,
            project_type: ProjectType.INTERNAL,
            title: 'My Project',
            description: 'My Personal Project Board',
            visibility: Visibility.PRIVATE,
            created_by: onboarding.member_id,
            completed: false,
            pinned: true,
        };

        const projectResult = await axios.post(`${process.env.SERVICE_PROJECT}/project/create`, {
            project,
        });

        const project_id = projectResult.data.project_id;

        const deleteOnboarding = await axios.delete(
            `${process.env.SERVICE_ACTIVITY}/onboarding/delete/${onboarding.member_id}`
        );

        return {data: {
            onboarding,
            project_id,
        }}

    }
    catch (err) {
        return err;
    }
};