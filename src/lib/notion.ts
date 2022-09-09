import axios from 'axios';
import { NotionDatabase } from "../controllers/pluginController/utils/types";
import { PageObjectResponse, PartialUserObjectResponse } from './notionApiEndpoint';

const serviceNotion = `${process.env.SERVICE_PLUGIN}/plugins/notion`;

export type AuthResponse = {
    access_token: string;
    token_type: string;
    bot_id: string;
    workspace_name: string;
    workspace_icon: string;
    workspace_id: string;
    owner: PartialUserObjectResponse;
}

export const auth = async (member_id: string, code: string): Promise<AuthResponse> => {
    try {
        const response = await axios.post(`${serviceNotion}/auth`, {
            member_id,
            code,
        });
        return response.data;
    } catch (err: any) {
        throw err
    }
}

export const getAllDatabase = async (member_id: string): Promise<NotionDatabase[]> => {
    try {
        const response = await axios.post(`${serviceNotion}/getalldatabase`, {
            member_id,
        });
        return response.data.databases;
    } catch (err: any) {
        throw err
    }
}

export const getDatabaseProperties = async (member_id: string, database_id: string) => {
    try {
        const response = await axios.post(`${serviceNotion}/getdatabaseproperties`, {
            member_id,
            database_id,
        });
        return response.data;
    } catch (err: any) {
        throw err
    }
}

export const getDatabase = async (member_id: string, database_id: string) => {
    try {
        const response = await axios.post(`${serviceNotion}/getdatabase`, {
            member_id,
            database_id,
        });
        return response.data;
    } catch (err: any) {
        throw err
    }
}

export const getPages = async (member_id: string, database_id: string) => {
    try {
        const response = await axios.post(`${serviceNotion}/getpages`, {
            member_id,
            database_id,
        });
        return response.data;
    } catch (err: any) {
        throw err
    }
}

export const getMemberIDs = async (people: any) => {
    try {
        let user_ids: string[] = [];
        people.map((user: any) => {
            user_ids.push(user.id)
        })

        const response = await axios.post(`${serviceNotion}/getmemberids`, {
            user_ids,
        });
        return response.data;
    } catch (err: any) {
        throw err
    }
}

export const getPageByID = async (pageId: string): Promise<PageObjectResponse> => {
    try {
        const response = await axios.get(`${serviceNotion}/page/${pageId}`);
        return response.data.page;
    } catch (err: any) {
        throw err
    }
}
