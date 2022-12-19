import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { Bounty, BountyFile, BountyFilter } from './utils/types';

export class BountyController {
    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const bounty: Bounty = req.body.bounty;
            const result = await axios.post(`${process.env.SERVICE_JOB}/bounty/create`, {
                bounty: bounty,
            });
            new CreateSuccess(res, 'BOUNTY', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while creating a bounty'));
        }
    };

    getBountyById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/bounty/${req.params.bountyId}`);
            new FetchSuccess(res, 'BOUNTY', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while fetching a bounty'));
        }
    };

    // listBountyForProject = async (req: Request, res: Response, next: NextFunction) => {
    //     try {
    //         const result = await axios.get(`${process.env.SERVICE_JOB}/bounty/list/${req.params.projectId}`);
    //         new FetchSuccess(res, 'BOUNTIES', result);
    //     } catch (err: any) {
    //         next(new ErrorException(err, 'Error while fetching bounties'));
    //     }
    // };

    listBountyByDAOId = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/bounty/list/${req.params.daoId}`);
            new FetchSuccess(res, 'BOUNTIES', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while fetching bounties by Dao id'));
        }
    };

    listCreatedBountyByMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/bounty/createdby/${req.params.memberId}`);
            new FetchSuccess(res, 'BOUNTIES', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while fetching bounties'));
        }
    };

    listBountyForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_ids: string[] = req.body.dao_ids;
            const filter: BountyFilter = req.body.filter;
            const result = await axios.post(`${process.env.SERVICE_JOB}/bounty/search`, {
                dao_ids: dao_ids,
                filter: filter,
            });
            new FetchSuccess(res, 'BOUNTIES', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while fetching bounties'));
        }
    };

    updateBounty = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const bounty: Bounty = req.body.bounty;
            const result = await axios.post(`${process.env.SERVICE_JOB}/bounty/update`, {
                bounty: bounty,
            });
            new UpdateSuccess(res, 'BOUNTY', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while updating a bounty'));
        }
    };

    deleteBounty = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_JOB}/bounty/delete/${req.params.bountyId}`);
            new DeleteSuccess(res, 'BOUNTY', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while deleting a bounty'));
        }
    };

    bountyFileCreate = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const bountyFile: BountyFile = req.body.bountyFile;
            const result = await axios.post(`${process.env.SERVICE_JOB}/bountyfile/create`, {
                bountyFile: bountyFile,
            });
            new CreateSuccess(res, 'BOUNTY FILE', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while creating a bounty'));
        }
    };

    getBountyFile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/bountyfile/list/${req.params.bountyId}`);
            new FetchSuccess(res, 'BOUNTY FILE', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while fetching a bounty file'));
        }
    };

    deleteBountyFile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_JOB}/bountyfile/${req.params.bountyFileId}`);
            new DeleteSuccess(res, 'BOUNTY FILE', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while deleting a bountyfile'));
        }
    };
}
