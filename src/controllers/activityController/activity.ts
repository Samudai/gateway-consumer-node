import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, FetchSuccess } from '../../lib/helper/Responsehandler';
import { Activity } from './utils/types';

export class ActivityController {
    createActivity = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const activity: Activity = req.body.activity;
            const result = await axios.post(`${process.env.SERVICE_ACTIVITY}/activity/add`, {
                activity: activity,
            });

            return new CreateSuccess(res, 'Activity', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating Activity'));
        }
    };

    getActivityByDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/activity/dao/${daoId}`);
            return new FetchSuccess(res, 'Activity by DAO', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching DAO Activity'));
        }
    };

    getActivitybyActionForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const action = req.params.action;
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/activity/action/${daoId}/${action}`);
            return new FetchSuccess(res, 'Activity by action for DAO', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching DAO Activity by Action'));
        }
    };

    getActivitybyMemberForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/activity/member/${daoId}/${memberId}`);
            return new FetchSuccess(res, 'Activity by Member for DAO', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching DAO Activity by Member'));
        }
    };

    getActivityByVisibility = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const visibility = req.params.visibility;
            const daoId = req.params.daoId;
            const result = await axios.get(
                `${process.env.SERVICE_ACTIVITY}/activity/visibility/${daoId}/${visibility}`
            );
            return new FetchSuccess(res, 'Activity by Visibility', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching Activity by Visibility'));
        }
    };

    getActivityByProject = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const projectId = req.params.projectId;
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/activity/project/${projectId}`);
            return new FetchSuccess(res, 'Activity by Project', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching Project Activity'));
        }
    };

    getActivityByTask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const taskId = req.params.taskId;
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/activity/task/${taskId}`);
            return new FetchSuccess(res, 'Activity by Task', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching Task Activity'));
        }
    };

    getDiscussionActivity = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const discussionId = req.params.discussionId;
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/activity/discussion/${discussionId}`);
            return new FetchSuccess(res, 'Activity Discussion', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching Discussion Activity'));
        }
    };

    getActivityForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/activity/get/member/${memberId}`);
            return new FetchSuccess(res, 'Activity for Member', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching Member Activity'));
        }
    };
}
