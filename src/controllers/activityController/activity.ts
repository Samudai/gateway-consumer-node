import axios from 'axios';
import { Request, Response, NextFunction } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, FetchSuccess } from '../../helper/SuccessHandler';
import { Activity } from './utils/types';

export class ActivityController {
    createActivity = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const activity: Activity = req.body.activity;
            const result = await axios.post(`${process.env.SERVICE_ACTIVITY}/activity/add`, {
                activity: activity,
            });
            next(new CreateSuccess(result, 'ACTIVITY'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while adding Activity'));
        }
    };

    getActivityByDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/activity/dao/${daoId}`);
            next(new FetchSuccess(result, 'ACTIVITY'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching DAO Activity'));
        }
    };

    getActivitybyActionForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const action = req.params.action;
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/activity/action/${daoId}/${action}`);
            next(new FetchSuccess(result, 'ACTIVITY'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching DAO Activity by Action'));
        }
    };

    getActivitybyMemberForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/activity/member/${daoId}/${memberId}`);
            next(new FetchSuccess(result, 'ACTIVITY'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching DAO Activity'));
        }
    };

    getActivityByVisibility = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const visibility = req.params.visibility;
            const daoId = req.params.daoId;
            const result = await axios.get(
                `${process.env.SERVICE_ACTIVITY}/activity/visibility/${daoId}/${visibility}`
            );
            next(new FetchSuccess(result, 'ACTIVITY'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching Activity by Visibility'));
        }
    };

    getActivityByProject = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const projectId = req.params.projectId;
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/activity/project/${projectId}`);
            next(new FetchSuccess(result, 'ACTIVITY'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching Project Activity'));
        }
    };

    getActivityByTask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const taskId = req.params.taskId;
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/activity/task/${taskId}`);
            next(new FetchSuccess(result, 'ACTIVITY'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching Task Activity'));
        }
    };

    getDiscussionActivity = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const discussionId = req.params.discussionId;
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/activity/discussion/${discussionId}`);
            next(new FetchSuccess(result, 'ACTIVITY'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching Discussion Activity'));
        }
    };

    getActivityForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const memberId = req.params.memberId;
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/activity/get/member/${memberId}`);
            next(new FetchSuccess(result, 'ACTIVITY'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching Member Activity'));
        }
    };
}
