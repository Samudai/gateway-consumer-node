import axios from 'axios';

const serviceNotion = `${process.env.SERVICE_PLUGIN}/plugins/notion`;

export const auth = async (member_id: string, code: string) => {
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

export const getAllDatabase = async (member_id: string) => {
    try {
        const response = await axios.post(`${serviceNotion}/getalldatabase`, {
            member_id,
        });
        return response.data;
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

export const importDatabase = async (member_id: string, database_id: string) => {
    try {
        const response = await axios.post(`${serviceNotion}/importdatabase`, {
            member_id,
            database_id,
        });
        return response.data;
    } catch (err: any) {
        throw err
    }
}


