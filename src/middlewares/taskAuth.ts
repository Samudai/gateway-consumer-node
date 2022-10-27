import { Response, Request, NextFunction } from 'express';
import axios from 'axios';
import { TaskStatus } from '../controllers/projectController/utils/enums';
import jwt from 'jsonwebtoken';
import { getDAOAccessForRole } from '../lib/helpers';
import { AccessType } from '../controllers/amsController/utils/types';
import { NotAuthorisedError } from '../errors/authError';
// import { getAccessRoles } from '../lib/helpers';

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

export const taskReviewAuth = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { taskId } = req.params;

        const result = await axios.get(`${process.env.SERVICE_PROJECT}/task/${taskId}`);
        const { status } = result.data;
        if (status === TaskStatus.IN_REVIEW) {
            next();
        } else {
            res.status(401).send({ message: 'Unauthorized', error: 'Task is not in review' });
        }
    } catch (err: any) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while checking task review auth', error: err.response.data });
        } else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
};

export const taskAccessAuth = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let jwtToken = req.headers['x-auth-token'] || req.headers.authorization || req.body.jwt;

        const daoId = req.headers.daoid as string;
        if (jwtToken.startsWith('Bearer ')) {
            jwtToken = jwtToken.slice(7, jwtToken.length);
        }

        if (!jwtToken || !daoId) {
            throw new NotAuthorisedError('Token/DAO not provided');
        }

        const payload = jwt.verify(jwtToken, process.env.JWT_KEY!) as MemberPayload;
        
        const { taskId } = req.params;

        const result = await axios.get(`${process.env.SERVICE_PROJECT}/task/${taskId}`);
        const { assignee } = result.data;
        const { member_id } = payload;
        const roleAccess = await getDAOAccessForRole(member_id, daoId);
        if (assignee.includes(member_id) || roleAccess) {
            next();
        } else {
            res.status(401).send({ message: 'Unauthorized', error: 'Member does not have access for this action' });
        }
    } catch (err: any) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while checking task access auth', error: err.response.data });
        } else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
};
