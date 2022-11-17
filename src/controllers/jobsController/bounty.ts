import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../helper/SuccessHandler';
import { Bounty, BountyFile, BountyFilter } from './utils/types';

export class BountyController {
    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const bounty: Bounty = req.body.bounty;
            const result = await axios.post(`${process.env.SERVICE_JOB}/bounty/create`, {
                bounty: bounty,
            });
            next(new CreateSuccess(result, 'BOUNTY'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a bounty'));
        }
    };

    getBountyById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/bounty/${req.params.bountyId}`);
            next(new FetchSuccess(result, 'BOUNTY'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a bounty'));
        }
    };

    listBountyForProject = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/bounty/list/${req.params.projectId}`);
            next(new FetchSuccess(result, 'BOUNTIES'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching bounties'));
        }
    };

    listCreatedBountyByMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/bounty/createdby/${req.params.memberId}`);
            next(new FetchSuccess(result, 'BOUNTIES'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching bounties'));
        }
    };

    listForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_ids: string[] = req.body.dao_ids;
            const filter: BountyFilter = req.body.filter;
            const result = await axios.post(`${process.env.SERVICE_JOB}/bounty/listForMember`, {
                dao_ids: dao_ids,
                filter: filter,
            });
            next(new FetchSuccess(result, 'BOUNTIES'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching bounties'));
        }
    };

    updateBounty = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const bounty: Bounty = req.body.bounty;
            const result = await axios.post(`${process.env.SERVICE_JOB}/bounty/update`, {
                bounty: bounty,
            });
            next(new UpdateSuccess(result, 'BOUNTY'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while updating a bounty'));
        }
    };

    deleteBounty = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_JOB}/bounty/${req.params.bountyId}`);
            next(new DeleteSuccess(result, 'BOUNTY'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting a bounty'));
        }
    };

    bountyFileCreate = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const bountyFile: BountyFile = req.body.bountyFile;
            const result = await axios.post(`${process.env.SERVICE_JOB}/bountyfile/create`, {
                bountyFile: bountyFile,
            });
            next(new CreateSuccess(result, 'BOUNTY FILE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a bounty'));
        }
    };

    getBountyFile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/bountyfile/list/${req.params.bountyId}`);
            next(new FetchSuccess(result, 'BOUNTY FILE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a bounty file'));
        }
    };

    deleteBountyFile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_JOB}/bountyfile/${req.params.bountyFileId}`);
            next(new DeleteSuccess(result, 'BOUNTY FILE'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting a bountyfile'));
        }
    };
}
