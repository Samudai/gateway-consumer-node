import axios from 'axios';
import { redis } from '../config/redisConfig';
import { FetchMemberType } from '../controllers/memberController/utils/enums';
import { MemberResponse } from '../controllers/memberController/utils/types';
import { IMember } from '../controllers/projectController/utils/types';

export const mapMemberToUsername = async (memberId: string): Promise<MemberResponse | null> => {
    try {
        //Check if in members cache

        const memberData = await redis.get(`member:${memberId}`);
        await redis.del(`member:${memberId}`);
        if (memberData) {
            const memberObj = JSON.parse(memberData);
            // const member: IMember = {
            //     member_id: memberObj.member_id,
            //     username: memberObj.username,
            //     profile_picture: memberObj.profile_picture,
            // };
            return memberObj;
        } else {
            const memberResponse = await axios.post(`${process.env.SERVICE_MEMBER}/member/fetch`, {
                type: FetchMemberType.MEMBER_ID,
                member_id: memberId,
            });

            //with expiry of 15mins
            await redis.setex(`member:${memberId}`, 900, JSON.stringify(memberResponse.data.member));
            //await redis.set(memberId, JSON.stringify(member));
            // const member: IMember = {
            //     member_id: memberResponse.data.member.member_id,
            //     username: memberResponse.data.member.username,
            //     profile_picture: memberResponse.data.member.profile_picture,
            // };

            // console.log(memberResponse.data.member);

            return memberResponse.data.member;
        }

        //If not in cache, fetch from db and add to cache
    } catch (err) {
        return null;
    }
};

export const bulkMemberMap = async (memberIds: string[]): Promise<IMember[]> => {
    try {
        const members: IMember[] = [];

        const newMemberIds = [...new Set(memberIds)];
        for (const memberId of newMemberIds) {
            const member = await mapMemberToUsername(memberId);
            members.push({
                member_id: member!.member_id,
                username: member!.username,
                profile_picture: member!.profile_picture,
                name: member!.name,
            });
        }
        return members;
    } catch (err: any) {
        return [];
    }
};
