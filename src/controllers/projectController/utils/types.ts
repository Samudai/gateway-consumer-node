import { Provider } from '../../paymentController/utils/types';
import { ApplicantType, CommentType, LinkType, ProjectType, ResponseType, Visibility } from './enums';

interface Metadata {
    [key: string]: string;
}

export interface IMember {
    member_id: string;
    username: string;
    profile_picture?: string;
    name?: string;
}

export interface IExtras {
    [key: string]: any;
}

/**
 * Project Type
 * @typedef {Project} Project
 *
 */
export type Project = {
    project_id?: string;
    link_id: string;
    type: LinkType;
    project_type: ProjectType;
    title: string;
    description: string;
    visibility: Visibility;
    start_date?: string;
    end_date?: string;
    created_by: string;
    updated_by?: string;
    department?: string;
    columns?: ProjectColumn[];
    total_col?: number;
    pinned: boolean;

    github_repos?: string[];
    poc_member_id?: string;
    discord_channel?: string;
    captain?: string;
    budget_amount?: number;
    budget_currency?: string;
    completed: boolean;

    contributors?: string[];
    contributor_list?: IMember[];

    created_at?: string;
    updated_at?: string;
};

/**
 * ProjectFile Type
 * @typedef {ProjectFile} ProjectFile
 *
 */
export type ProjectFile = {
    project_file_id: string;
    folder_id: string;
    name: string;
    url: string;
    metadata?: Metadata;

    created_at?: string;
    updated_at?: string;
};

/**
 * Task Type
 * @typedef {Task} Task
 *
 */
export type Task = {
    task_id: string;
    project_id: string;
    title: string;
    description: string;
    col: number;
    created_by: string;
    updated_by?: string;
    position: number;

    poc_member_id?: string;
    github_issue?: number;
    notion_page?: string;
    tags?: string[];
    deadline?: string;
    assignee_member?: string[];
    assignee_clan?: string[];
    feedback?: string;
    payout: Payout[];
    vc_claim?: string[];
    payment_created?: boolean;
    created_at?: string;
    updated_at?: string;
    github_pr?: GithubPR;

    //Formresponse optional fields
    response_id?: string;
    response_type?: ResponseType;
    mongo_object?: string;
    discussion_id?: string;
};

/**
 * GithubPR Type
 * @typedef {GithubPR} GithubPR
 *
 */
export type GithubPR = {
    id: string;
    title: string;
    html_url: string;
    state: string;
};

/**
 * Payout Type
 * @typedef {Payout} Payout
 *
 */
export type Payout = {
    id: string;
    name: string;
    provider: Provider;
    receiver_address?: string;
    payout_amount: number;
    payout_currency: string;
    safe_address: string;
    token_address?: string;
    completed: boolean;
};

/**
 * TaskFile Type
 * @typedef {TaskFile} TaskFile
 *
 */
export type TaskFile = {
    task_file_id: string;
    task_id: string;
    name: string;
    url: string;
    metadata?: Metadata;

    created_at?: string;
    updated_at?: string;
};

/**
 * SubTask Type
 * @typedef {SubTask} SubTask
 *
 */
export type SubTask = {
    subtask_id: string;
    task_id: string;
    title: string;
    completed: boolean;

    created_at?: string;
    updated_at?: string;
};

/**
 * Comment Type
 * @typedef {Comment} Comment
 *
 */
export type Comment = {
    id: string;
    link_id: string;
    body: string;
    author: string;
    type: CommentType;

    author_member?: IMember;

    tagged_members?: string[];

    created_at?: string;
    updated_at?: string;
};

/**
 * TaskAssign Type
 * @typedef {TaskAssign} TaskAssign
 *
 */
export type TaskAssign = {
    type: string;
    task_id: string;
    assignee_member?: string[];
    assignee_clan?: string[];
    updated_by: string;
};

/**
 * DAODetail Type
 * @typedef {DAODetail} DAODetail
 *
 */
export type DAODetail = {
    dao_id: string;
    roles: string[];
};

/**
 * Pagination Type
 * @typedef {Pagination} Pagination
 *
 */
export type Pagination = {
    offset: number;
    limit: number;
};

/**
 * ProjectColumn Type
 * @typedef {ProjectColumn} ProjectColumn
 *
 */
export type ProjectColumn = {
    column_id: number;
    name: string;
};

/**
 * ProjectResponse Type
 * @typedef {ProjectResponse} ProjectResponse
 *
 */
//Responses
export type ProjectResponse = {
    project_id?: string;
    link_id: string;
    type: LinkType;
    project_type: ProjectType;
    title: string;
    description: string;
    visibility: Visibility;
    start_date?: string;
    end_date?: string;
    created_by: string;
    updated_by?: string;
    department?: string;
    columns?: ProjectColumn[];
    total_col?: number;
    pinned: boolean;

    github_repos?: string[];
    poc_member_id?: string;
    discord_channel?: string;
    captain?: string;
    budget_amount?: number;
    budget_currency?: string;
    completed: boolean;

    access?: string;
    task_count?: number;
    completed_task_count?: number;

    poc_member?: IMember;
    captain_member?: IMember;
    extras?: IExtras;
    tasks?: Task[];

    contributors?: string[];
    contributor_list?: IMember[];

    created_at?: string;
    updated_at?: string;
};

/**
 * TaskResponse Type
 * @typedef {TaskResponse} TaskResponse
 *
 */
export type TaskResponse = {
    task_id: string;
    project_id: string;
    title: string;
    description: string;
    col: number;
    created_by: string;
    updated_by?: string;
    position: number;

    poc_member_id?: string;
    github_issue?: number;
    notion_page?: string;
    tags?: string[];
    deadline?: string;
    assignee_member?: string[];
    assignee_clan?: string[];
    feedback?: string;
    payout: Payout[];
    github_pr?: GithubPR;

    vc_claim?: string[];
    payment_created?: boolean;
    poc_member?: IMember;
    assignees?: IMember[];
    created_by_member?: IMember;

    files?: TaskFile[];
    subtasks?: SubTask[];
    comments?: Comment[];

    created_at?: string;
    updated_at?: string;
};

/**
 * TaskFormResponse Type
 * @typedef {TaskFormResponse} TaskFormResponse
 *
 */
export type TaskFormResponse = {
    response_id: string;
    project_id: string;
    response_type: ResponseType;
    mongo_object: string;
    title: string;
    col: number;
    position: number;

    discussion_id?: string;
    assignee_member?: string[];
    assignee_clan?: string[];
    updated_by?: string;

    created_at?: string;
    updated_at?: string;
};

/**
 * UpdateResponseColumn Type
 * @typedef {UpdateResponseColumn} UpdateResponseColumn
 *
 */
export type UpdateResponseColumn = {
    response_id: string;
    col: number;
    updated_by: string;
};

/**
 * AssignResponse Type
 * @typedef {AssignResponse} AssignResponse
 *
 */
export type AssignResponse = {
    type: ApplicantType;
    response_id: string;
    assignee_member?: string[];
    assignee_clan?: string[];
    updated_by: string;
};

/**
 * UpdateResponsePosition Type
 * @typedef {UpdateResponsePosition} UpdateResponsePosition
 *
 */
export type UpdateResponsePosition = {
    response_id: string;
    position: number;
    updated_by: string;
    project_id: string;
};

/**
 * UpdateProjectPinned Type
 * @typedef {UpdateProjectPinned} UpdateProjectPinned
 *
 */
export type UpdateProjectPinned = {
    project_id: string;
    pinned: boolean;
    updated_by: string;
    link_id: string;
};

/**
 * FileFolder Type
 * @typedef {FileFolder} FileFolder
 *
 */
export type FileFolder = {
    folder_id: string;
    project_id: string;
    name: string;

    description?: string;
    created_by?: string;
    updated_by?: string;

    created_at?: string;
    updated_at?: string;
};

/**
 * TaskCredentials Type
 * @typedef {TaskCredentials} TaskCredentials
 *
 */
export type TaskCredentials = {
    task_id: string;
    member_id: string;
    claim: boolean;

    created_at?: string;
};
