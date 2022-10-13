import { Response, Request } from 'express';
import axios from 'axios';
import { MemberActivity } from './utils/types';

export class MemberActivityController {
    createActivity = async (req: Request, res: Response) => {
        try {
            const activity: MemberActivity = req.body.activity;
            const member_id: string = req.body.member_id;
            activity.timestamp = Date.now();
            const result = await axios.post(`${process.env.SERVICE_ACTIVITY}/activity/member/add`, {
                activity,
                member_id,
            });
            res.status(201).send({ message: 'Activity created successfully', data: result.data.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Could not create Activity', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Error creating Activity', error: err });
            }
        }
    };

    getMemberActivity = async (req: Request, res: Response) => {
        try {
            const member_id: string = req.params.memberId;
            const result: any = await axios.get(`${process.env.SERVICE_ACTIVITY}/activity/member/get/${member_id}`);
            res.status(200).send({ message: 'Activity retrieved successfully', data: result.data.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Could not get Activity for user', error: err.response.data });
            } else {
                return res
                    .status(500)
                    .send({ message: 'Error getting Activity for a user', error: JSON.stringify(err) });
            }
        }
    };

    getMemberActivityByContext = async (req: Request, res: Response) => {
        try {
            const member_id: string = req.params.memberId;
            const context: string = req.params.context;
            const result: any = await axios.get(
                `${process.env.USER_ACTIVITY_SERVICE}/activity/member/get/${member_id}/${context}`
            );
            res.status(200).send({ message: 'Activity retrieved successfully', data: result.data.data });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Could not get Activity for user', error: err.response.data });
            } else {
                return res
                    .status(500)
                    .send({ message: 'Error getting Activity for a user', error: JSON.stringify(err) });
            }
        }
    };
}
