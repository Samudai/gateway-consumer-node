import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { getProjectAccess } from '../lib/accessHelpers';
import { AccessResponse, AccessType } from '../controllers/amsController/utils/types';
import { NotAuthorisedError } from '../errors/authError';

interface MemberPayload {
    member_id: string;
}

declare global {
    namespace Express {
        interface Request {
            currentMember: MemberPayload;
        }
    }
}

export const projectManageAccess = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let jwtToken = req.headers['x-auth-token'] || req.headers.authorization || req.body.jwt;

        const projectId = req.headers.projectid as string;
        const daoId = req.headers.daoid as string;
        if (jwtToken.startsWith('Bearer ')) {
            jwtToken = jwtToken.slice(7, jwtToken.length);
        }

        if (!jwtToken || !projectId || !daoId) {
            throw new NotAuthorisedError('Token/DAO/ProjectId not provided');
        }

        const payload = jwt.verify(jwtToken, process.env.JWT_KEY!) as MemberPayload;

        const result: AccessResponse = await getProjectAccess(payload.member_id, projectId, daoId);
        if (!result.access.manage_project) {
            throw new NotAuthorisedError('Member does not have access for this action');
        } else {
            res.locals.member_id = payload.member_id;
            next();
        }
    } catch (err) {
        return res.status(401).send({ message: 'Member does not have access for this action' });
    }
};

export const taskCreateAccess = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let jwtToken = req.headers['x-auth-token'] || req.headers.authorization || req.body.jwt;

        const projectId = req.headers.projectid as string;
        const daoId = req.headers.daoid as string;
        if (jwtToken.startsWith('Bearer ')) {
            jwtToken = jwtToken.slice(7, jwtToken.length);
        }

        if (!jwtToken || !projectId || !daoId) {
            throw new NotAuthorisedError('Token/DAO/ProjectId not provided');
        }

        const payload = jwt.verify(jwtToken, process.env.JWT_KEY!) as MemberPayload;
        const result = await getProjectAccess(payload.member_id, projectId, daoId);
        if (!result.access.create_task) {
            throw new NotAuthorisedError('Member does not have access for this action');
        } else {
            next();
        }
    } catch (err) {
        return res.status(401).send({ message: 'Member does not have access for this action' });
    }
};

export const projectViewAccess = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let jwtToken = req.headers['x-auth-token'] || req.headers.authorization || req.body.jwt;

        const projectid = req.headers.projectid as string;
        const daoid = req.headers.daoid as string;
        if (jwtToken.startsWith('Bearer ')) {
            jwtToken = jwtToken.slice(7, jwtToken.length);
        }

        if (!jwtToken || !projectid || !daoid) {
            throw new NotAuthorisedError('Token/DAO not provided');
        }

        const payload = jwt.verify(jwtToken, process.env.JWT_KEY!) as MemberPayload;
        const result = await getProjectAccess(payload.member_id, projectid, daoid);
        if (!result.access.view) {
            throw new NotAuthorisedError('Member does not have access for this action');
        } else {
            next();
        }
    } catch (err) {
        return res.status(401).send({ message: 'Member does not have access for this action' });
    }
};

// export const hiddenAccess = async (req: Request, res: Response, next: NextFunction) => {
//     try {
//         let jwtToken = req.headers['x-auth-token'] || req.headers.authorization || req.body.jwt;

//         const projectid = req.headers.projectid as string;
//         if (jwtToken.startsWith('Bearer ')) {
//             jwtToken = jwtToken.slice(7, jwtToken.length);
//         }

//         if (!jwtToken || !projectid) {
//             throw new NotAuthorisedError('Token/DAO not provided');
//         }
//         const payload = jwt.verify(jwtToken, process.env.JWT_KEY!) as MemberPayload;
//         const result = await getAccessForRole(payload.member_id, projectid);
//         if (!result) {
//             throw new NotAuthorisedError('Member does not have access for this action');
//         } else {
//             next();
//         }
//     } catch (err) {
//         return res.status(401).send({ message: 'Member does not have access for this action' });
//     }
// };

// export const accessForMember = async (req: Request, res: Response, next: NextFunction) => {
//     try {
//         let jwtToken = req.headers['x-auth-token'] || req.headers.authorization || req.body.jwt;

//         const projectid = req.headers.projectid as string;
//         if (jwtToken.startsWith('Bearer ')) {
//             jwtToken = jwtToken.slice(7, jwtToken.length);
//         }

//         if (!jwtToken || !projectid) {
//             throw new NotAuthorisedError('Token/DAO not provided');
//         }
//         const payload = jwt.verify(jwtToken, process.env.JWT_KEY!) as MemberPayload;
//         const result = await getAccessForRole(payload.member_id, projectid);
//         if (!result) {
//             throw new NotAuthorisedError('Member does not have access for this action');
//         } else {
//             res.locals.access = result;
//             next();
//         }
//     } catch (err) {
//         return res.status(401).send({ message: 'Member does not have access for this action' });
//     }
// };
