import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess } from '../../lib/helper/Responsehandler';
import { DAOMemberRole } from './utils/types';

export class MemberRoleController {
    /**
     * POST /api/dao/memberrole/create
     * @summary create
     * @tags dao
     * @security BasicAuth
     * @param {DAOMemberRole} request.body.required - DAOMemberRole type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_role: DAOMemberRole = req.body.memberRole;
            const result = await axios.post(`${process.env.SERVICE_DAO}/memberrole/create`, {
                member_role: member_role,
            });
            return new CreateSuccess(res, 'Member Role', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a MemberRole'));
        }
    };

    /**
     * DELETE /api/dao/memberrole/delete/{memberRoleId}
     * @summary delete
     * @tags dao
     * @security BasicAuth
     * @param {string} memberRoleId.path - Enter a memberRoleId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    delete = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const member_role_id = req.params.memberRoleId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/memberrole/delete/${member_role_id}`);
            return new DeleteSuccess(res, 'Member Role', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a MemberRole'));
        }
    };
}
