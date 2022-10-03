import { Response, Request, NextFunction } from 'express';
import axios from 'axios';
import { TaskStatus } from '../controllers/projectController/utils/enums';
import jwt from 'jsonwebtoken';
import { getAccessForRole } from '../lib/helpers';
import { AccessType } from '../controllers/amsController/utils/types';
// import { getAccessRoles } from '../lib/helpers';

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
        const jwt = req.headers.authorization || req.headers['x-access-token'] || req.body.jwt;
        if (!jwt) {
            res.status(401).send({ message: 'Unauthorized', error: 'No JWT Provided' });
        }
        const payload = jwt.verify(jwt, process.env.JWT_KEY!) as MemberPayload;

        const { taskId } = req.params;
        const daoId = req.query.daoId as string;

        const result = await axios.get(`${process.env.SERVICE_PROJECT}/task/${taskId}`);
        const { assignee } = result.data;
        const { member_id } = payload;
        const roleAccess = await getAccessForRole(member_id, daoId, AccessType.MANAGE_DAO);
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
