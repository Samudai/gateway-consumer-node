import axios from 'axios';
import { redis } from '../config/redisConfig';
import { FetchMemberType } from '../controllers/memberController/utils/enums';
import { IMember } from '../controllers/projectController/utils/types';

export const mapMemberToUsername = async (memberId: string): Promise<IMember> => {
    try {
        //Check if in members cache

        const memberData = await redis.get(memberId);
        if (memberData) {
            const memberObj = JSON.parse(memberData);
            const member: IMember = {
                member_id: memberObj.member_id,
                username: memberObj.username,
                profile_picture: memberObj.profile_picture,
            };
            return member;
        } else {
            const memberResponse = await axios.post(`${process.env.SERVICE_MEMBER}/member/fetch`, {
                type: FetchMemberType.MEMBER_ID,
                member_id: memberId,
            });

            const member: IMember = {
                member_id: memberResponse.data.member.member_id,
                username: memberResponse.data.member.username,
                profile_picture: memberResponse.data.member.profile_picture,
            };
            //with expiry of 15mins
            await redis.setex(memberId, 900, JSON.stringify(member));
            //await redis.set(memberId, JSON.stringify(member));
            return member;
        }

        //If not in cache, fetch from db and add to cache
    } catch (err) {
        return {
            member_id: memberId,
            username: 'Unknown',
        };
    }
};

export const bulkMemberMap = async (memberIds: string[]): Promise<IMember[]> => {
    try {
        const members: IMember[] = [];

        const newMemberIds = [...new Set(memberIds)];
        for (const memberId of newMemberIds) {
            const member = await mapMemberToUsername(memberId);
            members.push(member);
        }
        return members;
    } catch (err: any) {
        return [];
    }
};
