import { IMember } from '../../projectController/utils/types';

export enum AccessType {
    HIDDEN = 'hidden',
    VIEW = 'view',
    CREATE_TASK = 'create_task',
    MANAGE_PROJECT = 'manage_project',
    MANAGE_DAO = 'manage_dao',
    MANAGE_PAYMENT = 'manage_payment',
    MANAGE_JOB = 'manage_job',
    MANAGE_BOUNTY = 'manage_bounty',
}

export enum ProjectAccessType {
    HIDDEN = 'hidden',
    VIEW = 'view',
    CREATE_TASK = 'create_task',
    MANAGE_PROJECT = 'manage_project',
    MANAGE_DAO = 'manage_dao',
}

export type ProjectAccess = {
    id?: string;
    project_id: string;
    access: ProjectAccessType;
    members: string[];
    roles: string[];
    invite_link: string;
    created_at?: string;
    updated_at?: string;
};

export type ProjectAccessResponse = {
    id?: string;
    project_id: string;
    access: ProjectAccessType;
    members: IMember[];
    roles: string[];
    invite_link: string;
    created_at?: string;
    updated_at?: string;
};

export type DAOAccess = {
    id: string;
    dao_id: string;
    access: AccessType;
    members: string[];
    roles: string[];

    created_at?: string;
    updated_at?: string;
};

export type DAOAccessResponse = {
    id: string;
    dao_id: string;
    access: AccessType;
    members: IMember[];
    roles: string[];

    created_at?: string;
    updated_at?: string;
};

export type AccessResponse = {
    access: {
        manage_dao: boolean;
        view: boolean;
        create_task: boolean;
        manage_project: boolean;
        manage_payment: boolean;
        manage_job: boolean;
        manage_bounty: boolean;
    };
    accessLevel: string;
};

export type ProjAccessResponse = {
    access: {
        manage_dao: boolean;
        view: boolean;
        create_task: boolean;
        manage_project: boolean;
    };
    accessLevel: string;
};
