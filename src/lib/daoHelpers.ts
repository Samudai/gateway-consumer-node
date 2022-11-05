import axios from 'axios';
import { MemberDAOView } from '../controllers/daoControllers/utils/types';

const daoService = process.env.SERVICE_DAO;

export const getDaoForMember = async (memberId: string): Promise<MemberDAOView[]> => {
    try {
        const response = await axios.get(`${daoService}/dao/bymemberid/${memberId}`);
        return response.data.dao;
    } catch (err: any) {
        throw new Error(err);
    }
};
