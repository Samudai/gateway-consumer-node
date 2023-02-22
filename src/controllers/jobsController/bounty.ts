import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { Bounty, BountyFile, BountyFilter } from './utils/types';
import { bulkMemberMap } from '../../lib/memberUtils';

export class BountyController {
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

    getBountyById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/bounty/${req.params.bountyId}`);

            if (result.data.bounty) {
                const bounty = result.data.bounty;

                const depMap = new Map();
                const departmentResponse = await axios.get(
                    `${process.env.SERVICE_DAO}/department/list/${bounty.dao_id}`
                );

                departmentResponse.data.forEach((dep: any) => {
                    if (dep.department_id === bounty.department) {
                        depMap.set(dep.department_id, dep.name);
                    }
                });

                const created_by = result.data.bounty.created_by;
                const poc_list = result.data.bounty.poc_member_id;
                const memberList = await bulkMemberMap([...[created_by], ...[poc_list]]);
                const memberMap = new Map();
                memberList.forEach((member: any) => {
                    memberMap.set(member.member_id, member);
                });

                const bountyFiles = await axios.get(`${process.env.SERVICE_JOB}/bountyfile/list/${bounty.bounty_id}`);

                bounty.created_by = memberMap.get(bounty.created_by) || bounty.created_by;
                bounty.poc_member_id = memberMap.get(bounty.poc_member_id) || bounty.poc_member_id;
                bounty.department = depMap.get(bounty.department) || '';
                bounty.files = bountyFiles.data || '';
            }

            return new FetchSuccess(res, 'BOUNTY', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a bounty'));
        }
    };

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
                const departments = result.data.bounty
                    .filter((bounty: any) => bounty.department)
                    .map((bounty: any) => {
                        return {
                            dao_id: bounty.dao_id,
                            department_id: bounty.department,
                        };
                    });

                const depMap = new Map();
                await departments.map(async (department: any) => {
                    const departmentResponse = await axios.get(
                        `${process.env.SERVICE_DAO}/department/list/${department.dao_id}`
                    );
                    departmentResponse.data.forEach((dep: any) => {
                        if (dep.department_id === department.department_id) {
                            depMap.set(dep.department_id, dep.name);
                        }
                    });
                });

                const fileMap = new Map();
                await result.data.bounty.map(async (bounty: any) => {
                    const bountyFiles = await axios.get(
                        `${process.env.SERVICE_JOB}/bountyfile/list/${bounty.bounty_id}`
                    );
                    fileMap.set(bounty.bounty_id, bountyFiles.data);
                });

                const created_by = result.data.bounty.map((bounty: any) => bounty.created_by);
                const poc_list = result.data.bounty.map((bounty: any) => bounty.poc_member_id);
                const memberList = await bulkMemberMap([...created_by, ...poc_list]);
                const memberMap = new Map();
                memberList.forEach((member: any) => {
                    memberMap.set(member.member_id, member);
                });
                result.data.bounty = result.data.bounty.map((bounty: any) => {
                    bounty.created_by = memberMap.get(bounty.created_by) || bounty.created_by;
                    bounty.poc_member_id = memberMap.get(bounty.poc_member_id) || bounty.poc_member_id;
                    bounty.department = depMap.get(bounty.department) || '';
                    bounty.files = fileMap.get(bounty.bounty_id) || '';
                    return bounty;
                });
            }

            return new FetchSuccess(res, 'BOUNTY', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching bounties'));
        }
    };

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
                const departments = result.data.bounty
                    .filter((bounty: any) => bounty.department)
                    .map((bounty: any) => {
                        return {
                            dao_id: bounty.dao_id,
                            department_id: bounty.department,
                        };
                    });

                const depMap = new Map();
                await departments.map(async (department: any) => {
                    const departmentResponse = await axios.get(
                        `${process.env.SERVICE_DAO}/department/list/${department.dao_id}`
                    );
                    departmentResponse.data.forEach((dep: any) => {
                        if (dep.department_id === department.department_id) {
                            depMap.set(dep.department_id, dep.name);
                        }
                    });
                });

                const fileMap = new Map();
                await result.data.bounty.map(async (bounty: any) => {
                    const bountyFiles = await axios.get(
                        `${process.env.SERVICE_JOB}/bountyfile/list/${bounty.bounty_id}`
                    );
                    fileMap.set(bounty.bounty_id, bountyFiles.data);
                });

                const created_by = result.data.bounty.map((bounty: any) => bounty.created_by);
                const poc_list = result.data.bounty.map((bounty: any) => bounty.poc_member_id);
                const memberList = await bulkMemberMap([...created_by, ...poc_list]);
                const memberMap = new Map();
                memberList.forEach((member: any) => {
                    memberMap.set(member.member_id, member);
                });
                result.data.bounty = result.data.bounty.map((bounty: any) => {
                    bounty.created_by = memberMap.get(bounty.created_by) || bounty.created_by;
                    bounty.poc_member_id = memberMap.get(bounty.poc_member_id) || bounty.poc_member_id;
                    bounty.department = depMap.get(bounty.department) || '';
                    bounty.files = fileMap.get(bounty.bounty_id) || '';
                    return bounty;
                });
            }

            new FetchSuccess(res, 'BOUNTY', result);
        } catch (err) {
            next(new ErrorException(err, 'Error while fetching bounties'));
        }
    };

    listCreatedBountyByMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 25;
            const offset = (parseInt(page) - 1) * limit;
            const result = await axios.post(`${process.env.SERVICE_JOB}/bounty/createdby/${req.params.memberId}`, {
                limit: limit,
                offset: offset,
            });

            console.log(result.data);

            if (result.data.bounties) {
                const departments = result.data.bounties
                    .filter((bounty: any) => bounty.department)
                    .map((bounty: any) => {
                        return {
                            dao_id: bounty.dao_id,
                            department_id: bounty.department,
                        };
                    });

                const depMap = new Map();
                await departments.map(async (department: any) => {
                    const departmentResponse = await axios.get(
                        `${process.env.SERVICE_DAO}/department/list/${department.dao_id}`
                    );
                    departmentResponse.data.forEach((dep: any) => {
                        if (dep.department_id === department.department_id) {
                            depMap.set(dep.department_id, dep.name);
                        }
                    });
                });

                const fileMap = new Map();
                await result.data.bounties.map(async (bounty: any) => {
                    const bountyFiles = await axios.get(
                        `${process.env.SERVICE_JOB}/bountyfile/list/${bounty.bounty_id}`
                    );
                    fileMap.set(bounty.bounty_id, bountyFiles.data);
                });

                const created_by = result.data.bounties.map((bounty: any) => bounty.created_by);
                const poc_list = result.data.bounties.map((bounty: any) => bounty.poc_member_id);
                const memberList = await bulkMemberMap([...created_by, ...poc_list]);
                const memberMap = new Map();
                memberList.forEach((member: any) => {
                    memberMap.set(member.member_id, member);
                });
                result.data.bounties = result.data.bounties.map((bounty: any) => {
                    bounty.created_by = memberMap.get(bounty.created_by) || bounty.created_by;
                    bounty.poc_member_id = memberMap.get(bounty.poc_member_id) || bounty.poc_member_id;
                    bounty.department = depMap.get(bounty.department) || '';
                    bounty.files = fileMap.get(bounty.bounty_id) || '';
                    return bounty;
                });
            }

            return new FetchSuccess(res, 'BOUNTY', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching bounties'));
        }
    };

    listForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_ids: string[] = req.body.dao_ids;
            const filter: BountyFilter = req.body.filter;
            const result = await axios.post(`${process.env.SERVICE_JOB}/bounty/search`, {
                dao_ids: dao_ids,
                filter: filter,
            });

            if (result.data.bounties) {
                const departments = result.data.bounties
                    .filter((bounty: any) => bounty.department)
                    .map((bounty: any) => {
                        return {
                            dao_id: bounty.dao_id,
                            department_id: bounty.department,
                        };
                    });

                const depMap = new Map();
                await departments.map(async (department: any) => {
                    const departmentResponse = await axios.get(
                        `${process.env.SERVICE_DAO}/department/list/${department.dao_id}`
                    );
                    departmentResponse.data.forEach((dep: any) => {
                        if (dep.department_id === department.department_id) {
                            depMap.set(dep.department_id, dep.name);
                        }
                    });
                });

                const fileMap = new Map();
                await result.data.bounties.map(async (bounty: any) => {
                    const bountyFiles = await axios.get(
                        `${process.env.SERVICE_JOB}/bountyfile/list/${bounty.bounty_id}`
                    );
                    fileMap.set(bounty.bounty_id, bountyFiles.data);
                });

                const created_by = result.data.bounties.map((bounty: any) => bounty.created_by);
                const poc_list = result.data.bounties.map((bounty: any) => bounty.poc_member_id);
                const memberList = await bulkMemberMap([...created_by, ...poc_list]);
                const memberMap = new Map();
                memberList.forEach((member: any) => {
                    memberMap.set(member.member_id, member);
                });
                result.data.bounties = result.data.bounties.map((bounty: any) => {
                    bounty.created_by = memberMap.get(bounty.created_by) || bounty.created_by;
                    bounty.poc_member_id = memberMap.get(bounty.poc_member_id) || bounty.poc_member_id;
                    bounty.department = depMap.get(bounty.department) || '';
                    bounty.files = fileMap.get(bounty.bounty_id) || '';
                    return bounty;
                });
            }

            return new FetchSuccess(res, 'BOUNTY', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching bounties'));
        }
    };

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

    deleteBounty = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_JOB}/bounty/delete/${req.params.bountyId}`);
            return new DeleteSuccess(res, 'BOUNTY', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a bounty'));
        }
    };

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

    getBountyFile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/bountyfile/list/${req.params.bountyId}`);
            return new FetchSuccess(res, 'BOUNTY FILE', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a bounty file'));
        }
    };

    deleteBountyFile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_JOB}/bountyfile/${req.params.bountyFileId}`);
            return new DeleteSuccess(res, 'BOUNTY FILE', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a bountyfile'));
        }
    };
}
