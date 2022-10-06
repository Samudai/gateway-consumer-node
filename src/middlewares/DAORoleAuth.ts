import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { getAccessForRole } from '../lib/helpers';
import { AccessType } from '../controllers/amsController/utils/types';
import { NotAuthorisedError } from '../errors/authError';

interface MemberPayload {
    wallet_address: string;
    member_id: string;
}

declare global {
    namespace Express {
        interface Request {
            currentMember: MemberPayload;
        }
    }
}

// export const adminRoleAuth = async (req: Request, res: Response, next: NextFunction) => {
//   const jwtToken = req.headers['x-auth-token'] || req.headers.authorization || req.body.jwt;
//   if (!jwtToken) {
//     return next();
//   }
//   const payload = jwt.verify(jwtToken, process.env.JWT_KEY!) as MemberPayload;
//   const result = await getAccessRoles(payload.member_id, req.query.daoId);
//   console.log(result);
//   if (!result.admin) {
//     return res.status(401).send({ message: 'Member does not have access for this action' });
//   }

//   next();
// };

// export const memberRoleAuth = async (req: Request, res: Response, next: NextFunction) => {
//   const jwtToken = req.headers['x-auth-token'] || req.headers.authorization || req.body.jwt;
//   if (!jwtToken) {
//     return next();
//   }
//   const payload = jwt.verify(jwtToken, process.env.JWT_KEY!) as MemberPayload;
//   const result = await getAccessRoles(payload.member_id, req.query.daoId);
//   console.log(result);
//   if (!result.view_access) {
//     return res.status(401).send({ message: 'Member does not have access for this action' });
//   }

//   next();
// };

//Should have access to certain roles only

export const manageDaoAccess = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const jwtToken = req.headers['x-auth-token'] || req.headers.authorization || req.body.jwt;
        const daoId = req.headers.daoId as string;
        if (!jwtToken || !daoId) {
            throw new NotAuthorisedError('Token/DAO not provided');
        }
        const payload = jwt.verify(jwtToken, process.env.JWT_KEY!) as MemberPayload;
        const result = await getAccessForRole(payload.member_id, daoId, AccessType.MANAGE_DAO);
        if (!result) {
            throw new NotAuthorisedError('Member does not have access for this action');
        } else {
            next();
        }
    } catch (err) {
        return res.status(401).send({ message: 'Member does not have access for this action' });
    }
};

export const manageProjectAccess = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const jwtToken = req.headers['x-auth-token'] || req.headers.authorization || req.body.jwt;
        const daoId = req.headers.daoId as string;
        if (!jwtToken || !daoId) {
            throw new NotAuthorisedError('Token/DAO not provided');
        }
        const payload = jwt.verify(jwtToken, process.env.JWT_KEY!) as MemberPayload;
        const result = await getAccessForRole(payload.member_id, daoId, AccessType.MANAGE_PROJECT);
        if (!result) {
            throw new NotAuthorisedError('Member does not have access for this action');
        } else {
            next();
        }
    } catch (err) {
        return res.status(401).send({ message: 'Member does not have access for this action' });
    }
};

export const createTaskAccess = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const jwtToken = req.headers['x-auth-token'] || req.headers.authorization || req.body.jwt;
        const daoId = req.headers.daoId as string;
        if (!jwtToken || !daoId) {
            throw new NotAuthorisedError('Token/DAO not provided');
        }
        const payload = jwt.verify(jwtToken, process.env.JWT_KEY!) as MemberPayload;
        const result = await getAccessForRole(payload.member_id, daoId, AccessType.CREATE_TASK);
        if (!result) {
            throw new NotAuthorisedError('Member does not have access for this action');
        } else {
            next();
        }
    } catch (err) {
        return res.status(401).send({ message: 'Member does not have access for this action' });
    }
};

export const viewAccess = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const jwtToken = req.headers['x-auth-token'] || req.headers.authorization || req.body.jwt;
        const daoId = req.headers.daoId as string;
        if (!jwtToken || !daoId) {
            throw new NotAuthorisedError('Token/DAO not provided');
        }
        const payload = jwt.verify(jwtToken, process.env.JWT_KEY!) as MemberPayload;
        const result = await getAccessForRole(payload.member_id, daoId, AccessType.VIEW);
        if (!result) {
            throw new NotAuthorisedError('Member does not have access for this action');
        } else {
            next();
        }
    } catch (err) {
        return res.status(401).send({ message: 'Member does not have access for this action' });
    }
};

export const hiddenAccess = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const jwtToken = req.headers['x-auth-token'] || req.headers.authorization || req.body.jwt;
        const daoId = req.headers.daoId as string;
        if (!jwtToken || !daoId) {
            throw new NotAuthorisedError('Token/DAO not provided');
        }
        const payload = jwt.verify(jwtToken, process.env.JWT_KEY!) as MemberPayload;
        const result = await getAccessForRole(payload.member_id, daoId, AccessType.HIDDEN);
        if (!result) {
            throw new NotAuthorisedError('Member does not have access for this action');
        } else {
            next();
        }
    } catch (err) {
        return res.status(401).send({ message: 'Member does not have access for this action' });
    }
};
