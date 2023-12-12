import { DAOSocial } from '@samudai_xyz/gateway-consumer-types';
import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import { redis } from '../../config/redisConfig';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';

const TTL = 120; // Replace this with your desired TTL

export class DAOSocialController {
    createSocial = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoSocial: DAOSocial[] = req.body.daoSocial;
            const result = await axios.post(`${process.env.SERVICE_DAO}/social/create`, {
                social: daoSocial,
            });
            // Invalidate the cache for this DAO's socials because they are no longer accurate
            daoSocial.forEach(async (social) => {
                await redis.del(`dao:${social.dao_id}:socials`);
            });
            new CreateSuccess(res, 'DAO SOCIAL', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while creating DAO social'));
        }
    };

    getSocial = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const key = `dao:${daoId}:socials`;

            // Try to get the DAO social entries from Redis
            const cachedDaoSocials = await redis.get(key);
            let daoSocials: DAOSocial[] = cachedDaoSocials ? JSON.parse(cachedDaoSocials) : null;

            if (!daoSocials) {
                // DAO social entries are not available in Redis. Fetch them from the database
                const result = await axios.get(`${process.env.SERVICE_DAO}/social/list/${daoId}`);
                daoSocials = result.data;

                // Cache the DAO social entries for future requests
                await redis.setex(key, TTL, JSON.stringify(daoSocials));
            }

            new FetchSuccess(res, 'DAO SOCIAL', daoSocials);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while fetching DAO social'));
        }
    };

    updateSocial = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoSocial: DAOSocial[] = req.body.daoSocial;
            const result = await axios.post(`${process.env.SERVICE_DAO}/social/update`, {
                social: daoSocial,
            });
            // Invalidate the cache for this DAO's socials because they are no longer accurate
            daoSocial.forEach(async (social) => {
                await redis.del(`dao:${social.dao_id}:socials`);
            });
            new UpdateSuccess(res, 'DAO SOCIAL', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while updating DAO social'));
        }
    };

    deleteSocial = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const socialId = req.params.socialId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/social/delete/${daoId}/${socialId}`);
            // Invalidate the cache for this DAO's socials because they are no longer accurate
            await redis.del(`dao:${daoId}:socials`);
            new DeleteSuccess(res, 'DAO SOCIAL', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while deleting DAO social'));
        }
    };
}
