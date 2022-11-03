import { CreateBucketCommandOutput, S3Client } from '@aws-sdk/client-s3';
import { PartialUserObjectResponse } from './notionApiEndpoint';

export type AWSInit = {
    s3Client: S3Client;
    data: CreateBucketCommandOutput;
};

export type AuthResponse = {
    access_token: string;
    token_type: string;
    bot_id: string;
    workspace_name: string;
    workspace_icon: string;
    workspace_id: string;
    owner: PartialUserObjectResponse;
};

export type NotionTaskResponse = {
    task_id: string;
    notion_page: string;
    notion_property: string;
};

export type Guilds = {
    id: string;
    name: string;
    icon: string | null;
    owner: boolean;
    permissions: number;
    features: string[];
    permissions_new: string;
};

export type GuildStatus = {
    id: string;
    name: string;
    dao_id?: string;
    isOnboarded: boolean;
    onboardingIntegration?: any;
    onboardingData?: any;
    goTo?: {
        step: number;
        name: string;
    };
};

export type MemberGuilds = {
    [key: string]: GuildStatus;
};

export type GuildInfo = {
    label: string;
    value: string;
};
