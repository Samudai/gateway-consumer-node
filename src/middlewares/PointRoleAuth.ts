import { NextFunction, Request, Response } from 'express';
import axios from 'axios';
import { redis } from '../config/redisConfig';
import { NotAuthorisedError } from '../errors/authError';

async function managerPointWorker(req: Request, res: Response) {
    const memberId = req.headers.memberid as string;
    const pointId = req.headers.pointid as string;

    if (!memberId || memberId === '' || !pointId) {
        throw new NotAuthorisedError('Token/DAO not provided');
    }

    const accessDataString = await redis.get(`point${pointId}:member${memberId}`);
    const accessData = JSON.parse(accessDataString as string);
    let cachedSdkData: any;
    if (accessData) {
        cachedSdkData = accessData;
    } else {
        const accessForMember = await axios.post(`${process.env.SERVICE_POINT}/access/formember`, {
            member_id: memberId,
            point_id: pointId,
        });
        const accessObj = accessForMember.data;
        cachedSdkData = accessObj;
        const key = `point${pointId}:member${memberId}`;
        await redis.set(key, JSON.stringify(accessObj));
        await redis.sadd(`point${pointId}:index`, key);
    }

    return cachedSdkData;
}

export const pointAdminAccess = async (req: Request, res: Response, next: NextFunction) => {
    try {
        var result = await managerPointWorker(req, res);

        console.log(result);

        if (!result.includes('admin')) {
            return res.status(401).send({ message: 'Member does not have access for this action' });
        } else {
            next();
        }
    } catch (err) {
        return res.status(401).send({ message: 'Member does not have access for this action' });
    }
};
