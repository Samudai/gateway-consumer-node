import { Request, Response, NextFunction } from 'express';
import { NotAuthorisedError } from '../errors/authError';
import { redis } from '../config/redisConfig';
import axios from 'axios';
/**
 * VerifyAuth and RequireAuth Middleware -> Helper
 * @param req
 * @param res
 * @param next
 */

type SdkRedisObj = {
    point_id: string[] | undefined;
    allowed_origins: string[];
};
export const requireSdkAuth = async (req: Request, res: Response, next: NextFunction) => {
    const apiKey: any = req.headers['api_key'] || req.headers.api_key;
    const pointId = req.headers['point_id'] || req.headers.pointId;
    if (apiKey) {
        const sdkData = await redis.hgetall(apiKey);
        let cachedSdkData: any;
        if (Object.keys(sdkData).length > 0) {
            cachedSdkData = sdkData;
        } else {
            const sdkResponse = await axios.get(`${process.env.SERVICE_POINT}/sdk/getByApi/${apiKey}`);
            const sdkObj = sdkResponse.data.sdk;
            const hashmap: { [key: string]: any } = {};
            const sdkJSON: SdkRedisObj = {
                point_id: sdkObj.point_id,
                allowed_origins: sdkObj.allowed_origins,
            };
            const sdkJSONString = JSON.stringify(sdkJSON);
            hashmap[apiKey] = sdkJSONString;
            await redis.hmset(apiKey, hashmap);
            cachedSdkData = hashmap;
        }
        const parsedSdkJSON: SdkRedisObj = JSON.parse(cachedSdkData[apiKey]);
        const pointIdExists = parsedSdkJSON.point_id?.some((key) => key === pointId);
        const authorized_origin = parsedSdkJSON.allowed_origins?.some((key) => key === req.headers.origin);
        if (
            !authorized_origin &&
            req.headers.origin !== 'https://dev.points.samudai.xyz' &&
            req.headers.origin !== 'https://points.samudai.xyz'
        ) {
            res.status(401).send({ message: 'Unauthorized Origin' });
            return;
            // throw new NotAuthorisedError('Unauthorized Origin');
        }
        if (!pointIdExists) {
            res.status(401).send({ message: 'Given PointId is not set for the provided API Key' });
            return;
            // throw new NotAuthorisedError('Given PointId is not set for the provided API Key');
        }
    } else {
        res.status(401).send({ message: 'API Key not provided' });
        return;
        // throw new NotAuthorisedError('API Key not provided');
    }

    next();
};
