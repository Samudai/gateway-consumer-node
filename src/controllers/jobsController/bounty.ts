import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { Bounty, BountyFile, BountyFilter } from './utils/types';
import { getAttachmentBounties, getAttachmentBounty } from '../../lib/job';

export class BountyController {
    /**
     * POST /api/bounty/create
     * @summary create
     * @tags bounty
     * @security BasicAuth
     * @param {Bounty} request.body.required
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const bounty: Bounty = req.body.bounty;
            const result = await axios.post(`${process.env.SERVICE_JOB}/bounty/create`, {
                bounty: bounty,
            });
            return new CreateSuccess(res, 'BOUNTY', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a bounty'));
        }
    };

    /**
     * GET /api/bounty/{bountyId}
     * @summary getBountyById
     * @tags bounty
     * @security BasicAuth
     * @param {string} bountyId.path - Enter a bountyId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getBountyById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/bounty/${req.params.bountyId}`);

            if (result.data.bounty) {
                result.data.bounty = await getAttachmentBounty(result.data.bounty);
            }
            return new FetchSuccess(res, 'BOUNTY', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a bounty'));
        }
    };

    /**
     * GET /api/bounty/list/{daoId}
     * @summary listBountyForDao
     * @tags bounty
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    listBountyForDao = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 25;
            const offset = (parseInt(page) - 1) * limit;
            const result = await axios.post(`${process.env.SERVICE_JOB}/bounty/list/${req.params.daoId}`, {
                limit: limit,
                offset: offset,
            });

            if (result.data.bounty) {
                result.data.bounty = await getAttachmentBounties(result.data.bounty);
            }
            return new FetchSuccess(res, 'BOUNTIES', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching bounties'));
        }
    };

    /**
     * GET /api/bounty/get/openlist
     * @summary listOpenBounty
     * @tags bounty
     * @security BasicAuth
     * @param {string} page.query.required - Enter page no.
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    listOpenBounty = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 25;
            const offset = (parseInt(page) - 1) * limit;
            const result = await axios.post(`${process.env.SERVICE_JOB}/bounty/openlist`, {
                limit: limit,
                offset: offset,
            });

            if (result.data.bounty) {
                result.data.bounty = await getAttachmentBounties(result.data.bounty);
            }

            return new FetchSuccess(res, 'BOUNTIES', result);
        } catch (err) {
            next(new ErrorException(err, 'Error while fetching bounties'));
        }
    };

    /**
     * GET /api/bounty/list/created/{memberId}
     * @summary listCreatedBountyByMember
     * @tags bounty
     * @security BasicAuth
     * @param {string} memberId.path - Enter a daoId
     * @param {string} page.query.required - Enter page no.
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    listCreatedBountyByMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 25;
            const offset = (parseInt(page) - 1) * limit;
            const result = await axios.post(`${process.env.SERVICE_JOB}/bounty/createdby/${req.params.memberId}`, {
                limit: limit,
                offset: offset,
            });

            if (result.data.bounties) {
                result.data.bounty = await getAttachmentBounties(result.data.bounties);
            }
            return new FetchSuccess(res, 'BOUNTIES', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching bounties'));
        }
    };

    /**
     * A type
     * @typedef {object} listForMember
     * @property {Array<string>} dao_ids.required - The daoids
     * @property {BountyFilter} filter.required - The filter
     */

    /**
     * POST /api/bounty/list/member
     * @summary listForMember
     * @tags bounty
     * @security BasicAuth
     * @param {listForMember} request.body.required
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    listForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_ids: string[] = req.body.dao_ids;
            const filter: BountyFilter = req.body.filter;
            const result = await axios.post(`${process.env.SERVICE_JOB}/bounty/search`, {
                dao_ids: dao_ids,
                filter: filter,
            });

            if (result.data.bounties) {
                result.data.bounty = await getAttachmentBounties(result.data.bounties);
            }
            return new FetchSuccess(res, 'BOUNTIES', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching bounties'));
        }
    };

    /**
     * POST /api/bounty/update
     * @summary updateBounty
     * @tags bounty
     * @security BasicAuth
     * @param {Bounty} request.body.required
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    updateBounty = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const bounty: Bounty = req.body.bounty;
            const result = await axios.post(`${process.env.SERVICE_JOB}/bounty/update`, {
                bounty: bounty,
            });
            return new UpdateSuccess(res, 'BOUNTY', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating a bounty'));
        }
    };

    /**
     * DELETE /api/bounty/delete/{bountyId}
     * @summary deleteBounty
     * @tags bounty
     * @security BasicAuth
     * @param {string} bountyId.path - Enter a bountyId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteBounty = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_JOB}/bounty/delete/${req.params.bountyId}`);
            return new DeleteSuccess(res, 'BOUNTY', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a bounty'));
        }
    };

    /**
     * POST /api/bountyFile/create
     * @summary bountyFileCreate
     * @tags bountyFile
     * @security BasicAuth
     * @param {BountyFile} request.body.required
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    bountyFileCreate = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const bounty_file: BountyFile = req.body.bountyFile;

            const result = await axios.post(`${process.env.SERVICE_JOB}/bountyfile/create`, {
                bounty_file: bounty_file,
            });
            return new CreateSuccess(res, 'BOUNTY FILE', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a bounty'));
        }
    };

    /**
     * GET /api/bountyFile/list/{bountyId}
     * @summary getBountyFile
     * @tags bountyFile
     * @security BasicAuth
     * @param {string} bountyId.path - Enter a bountyId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    getBountyFile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/bountyfile/list/${req.params.bountyId}`);
            return new FetchSuccess(res, 'BOUNTY FILE', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a bounty file'));
        }
    };

    /**
     * DELETE /api/bountyFile/delete/{fileId}
     * @summary deleteBountyFile
     * @tags bountyFile
     * @security BasicAuth
     * @param {string} fileId.path - Enter a fileId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteBountyFile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_JOB}/bountyfile/${req.params.bountyFileId}`);
            return new DeleteSuccess(res, 'BOUNTY FILE', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a bountyfile'));
        }
    };
}
