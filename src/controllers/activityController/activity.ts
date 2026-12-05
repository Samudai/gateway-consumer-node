import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, FetchSuccess } from '../../lib/helper/Responsehandler';
import { Activity } from './utils/types';

export class ActivityController {
    /**
     * POST /api/activity/add
     * @summary createActivity
     * @tags activity
     * @security BasicAuth
     * @param {Activity} request.body.required - Activity type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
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

    /**
     * GET /api/activity/dao/{daoId}
     * @summary getActivityByDAO
     * @tags activity
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @return {object} 200 - Activity success response - application/json
     * @return {object} 500 - Internal error response
     */
    getActivityByDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/activity/dao/${daoId}`);
            return new FetchSuccess(res, 'Activity by DAO', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching DAO Activity'));
        }
    };

    /**
     * GET /api/activity/action/{daoId}/{action}
     * @summary getActivitybyActionForDAO
     * @tags activity
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @param {string} action.path - Enter an Action
     * @return {object} 200 - Activity success response - application/json
     * @return {object} 500 - Internal error response
     */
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

    /**
     * GET /api/activity/member/{daoId}/{memberId}
     * @summary getActivitybyMemberForDAO
     * @tags activity
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @param {string} memberId.path - Enter a Member Id
     * @return {object} 200 - Activity success response - application/json
     * @return {object} 500 - Internal error response
     */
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

    /**
     * GET /api/activity/visibility/{daoId}/{visibility}
     * @summary getActivityByVisibility
     * @tags activity
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @param {string} visibility.path - Enter visibility - enum:PUBLIC,PRIVATE
     * @return {object} 200 - Activity success response - application/json
     * @return {object} 500 - Internal error response
     */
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

    /**
     * GET /api/activity/project/{projectId}
     * @summary getActivityByProject
     * @tags activity
     * @security BasicAuth
     * @param {string} projectId.path - Enter a project id
     * @return {object} 200 - Activity success response - application/json
     * @return {object} 500 - Internal error response
     */
    getActivityByProject = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const projectId = req.params.projectId;
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/activity/project/${projectId}`);
            return new FetchSuccess(res, 'Activity by Project', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching Project Activity'));
        }
    };

    /**
     * GET /api/activity/task/{taskId}
     * @summary getActivityByTask
     * @tags activity
     * @security BasicAuth
     * @param {string} taskId.path - Enter a task id
     * @return {object} 200 - Activity success response - application/json
     * @return {object} 500 - Internal error response
     */
    getActivityByTask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const taskId = req.params.taskId;
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/activity/task/${taskId}`);
            return new FetchSuccess(res, 'Activity by Task', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching Task Activity'));
        }
    };

    /**
     * GET /api/activity/discussion/{discussionId}
     * @summary getDiscussionActivity
     * @tags activity
     * @security BasicAuth
     * @param {string} discussionId.path - Enter a discussion id
     * @return {object} 200 - Activity success response - application/json
     * @return {object} 500 - Internal error response
     */
    getDiscussionActivity = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const discussionId = req.params.discussionId;
            const result = await axios.get(`${process.env.SERVICE_ACTIVITY}/activity/discussion/${discussionId}`);
            return new FetchSuccess(res, 'Activity Discussion', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching Discussion Activity'));
        }
    };

    /**
     * GET /api/activity/get/member/{memberId}
     * @summary getActivityForMember
     * @tags activity
     * @security BasicAuth
     * @param {string} memberId.path - Enter a member id
     * @return {object} 200 - Activity success response - application/json
     * @return {object} 500 - Internal error response
     */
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
