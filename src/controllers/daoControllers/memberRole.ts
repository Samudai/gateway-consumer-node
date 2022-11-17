import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess } from '../../helper/SuccessHandler';
import { DAOMemberRole } from './utils/types';

export class MemberRoleController {
    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_role: DAOMemberRole = req.body.memberRole;
            const result = await axios.post(`${process.env.SERVICE_DAO}/memberrole/create`, {
                member_role: member_role,
            });
            next(new CreateSuccess(result, 'MEMBER ROLE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a MemberRole'));
        }
    };

    delete = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_role_id = req.params.memberRoleId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/memberrole/delete/${member_role_id}`);
            next(new DeleteSuccess(result, 'MEMBER ROLE'));
            return res.status(200).send({
                message: 'MemberRole deleted successfully',
                data: result.data,
            });
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting a MemberRole'));
        }
    };
}
