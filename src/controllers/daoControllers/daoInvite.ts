import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { AddSuccess, CreateSuccess, DeleteSuccess } from '../../lib/helper/Responsehandler';

export class DAOInviteController {
    /**
     * A type
     * @typedef {object} InviteCreate
     * @property {string} daoId.required - The dao id
     * @property {string} created_by.required - The created_by timezone
     */

    /**
     * POST /api/dao/invite/create
     * @summary create
     * @tags dao
     * @security BasicAuth
     * @param {InviteCreate} request.body.required - InviteCreate type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_id: string = req.body.dao_id;
            const created_by: string = req.body.created_by;
            const result = await axios.post(`${process.env.SERVICE_DAO}/daoinvite/create`, {
                dao_id,
                created_by,
            });
            return new CreateSuccess(res, 'DAO Invite', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a dao invite'));
        }
    };

    /**
     * DELETE /api/dao/invite/delete/{inviteId}
     * @summary deleteInvite
     * @tags dao
     * @security BasicAuth
     * @param {string} inviteId.path - Enter an inviteId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteInvite = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const inviteId = req.params.inviteId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/daoinvite/delete/${inviteId}`);

            return new DeleteSuccess(res, 'DAO Invite', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a dao invite'));
        }
    };

    /**
     * A type
     * @typedef {object} addMemberInvite
     * @property {string} invite_code.required - The invite_code
     * @property {string} member_id.required - The member_id
     */

    /**
     * POST /api/dao/invite/add/member
     * @summary addMemberByInvite
     * @tags dao
     * @security BasicAuth
     * @param {addMemberInvite} request.body.required - addMemberInvite type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    addMemberByInvite = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const invite_code = req.body.invite_code;
            const member_id: string = req.body.member_id;
            const result = await axios.post(`${process.env.SERVICE_DAO}/daoinvite/addmember`, {
                invite_code,
                member_id,
            });
            return new AddSuccess(res, 'Member By Invite', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while adding a member'));
        }
    };
}
