import { IMember } from '../../projectController/utils/types';

export enum AccessType {
    HIDDEN = 'hidden',
    VIEW = 'view',
    CREATE_TASK = 'create_task',
    MANAGE_PROJECT = 'manage_project',
    MANAGE_DAO = 'manage_dao',
}

/**
 * ProjectAccess Type
 * @typedef {ProjectAccess} ProjectAccess
 *
 */
export type ProjectAccess = {
    id?: string;
    project_id: string;
    access: AccessType;
    members: string[];
    roles: string[];
    invite_link: string;
    created_at?: string;
    updated_at?: string;
};

/**
 * ProjectAccessResponse Type
 * @typedef {ProjectAccessResponse} ProjectAccessResponse
 *
 */
export type ProjectAccessResponse = {
    id?: string;
    project_id: string;
    access: AccessType;
    members: IMember[];
    roles: string[];
    invite_link: string;
    created_at?: string;
    updated_at?: string;
};

/**
 * DAOAccess Type
 * @typedef {DAOAccess} DAOAccess
 *
 */
export type DAOAccess = {
    id: string;
    dao_id: string;
    access: AccessType;
    members: string[];
    roles: string[];

    created_at?: string;
    updated_at?: string;
};

/**
 * DAOAccessResponse Type
 * @typedef {DAOAccessResponse} DAOAccessResponse
 *
 */
export type DAOAccessResponse = {
    id: string;
    dao_id: string;
    access: AccessType;
    members: IMember[];
    roles: string[];

    created_at?: string;
    updated_at?: string;
};

/**
 * AccessResponse Type
 * @typedef {AccessResponse} AccessResponse
 *
 */
export type AccessResponse = {
    access: {
        manage_dao: boolean;
        view: boolean;
        create_task: boolean;
        manage_project: boolean;
    };
    accessLevel: string;
};
