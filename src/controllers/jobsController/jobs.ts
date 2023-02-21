import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { JobFilter, Opportunity } from './utils/types';
import { bulkMemberMap } from '../../lib/memberUtils';
import { Department } from '../daoControllers/utils/types';

type OpportunityResponse = {
    opportunity: Opportunity[];
};

export class JobsController {
    createJob = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const opportunity: Opportunity = req.body.opportunity;
            const result = await axios.post(`${process.env.SERVICE_JOB}/job/create`, {
                opportunity: opportunity,
            });
            return new CreateSuccess(res, 'OPPORTUNITY', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating an opportunity'));
        }
    };

    updateJob = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const opportunity: Opportunity = req.body.opportunity;
            const result = await axios.post(`${process.env.SERVICE_JOB}/job/update`, {
                opportunity: opportunity,
            });
            return new UpdateSuccess(res, 'OPPORTUNITY', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while updating an opportunity'));
        }
    };

    getJob = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/job/${req.params.jobId}`);

            if (result.data.opportunity) {
                const job = result.data.opportunity;

                const depMap = new Map();
                const departmentResponse = await axios.get(`${process.env.SERVICE_DAO}/department/list/${job.dao_id}`);

                departmentResponse.data.forEach((dep: any) => {
                    if (dep.department_id === job.department) {
                        depMap.set(dep.department_id, dep.name);
                    }
                });

                const created_by = result.data.opportunity.created_by;
                const poc_list = result.data.opportunity.poc_member_id;
                const memberList = await bulkMemberMap([...[created_by], ...[poc_list]]);
                const memberMap = new Map();
                memberList.forEach((member: any) => {
                    memberMap.set(member.member_id, member);
                });

                job.created_by = memberMap.get(job.created_by) || job.created_by;
                job.poc_member_id = memberMap.get(job.poc_member_id) || job.poc_member_id;
                job.department = depMap.get(job.department) || '';
                console.log(job);
            }
            return new FetchSuccess(res, 'OPPORTUNITY', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving an opportunity'));
        }
    };

    getJobCreatedByMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 10;
            const offset = (parseInt(page) - 1) * limit;
            const result = await axios.post(`${process.env.SERVICE_JOB}/job/createdby/${req.params.memberId}`, {
                limit: limit,
                offset: offset,
            });

            if (result.data.opportunities) {
                const departments = result.data.opportunities
                    .filter((job: any) => job.department)
                    .map((job: any) => {
                        return {
                            dao_id: job.dao_id,
                            department_id: job.department,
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

                const created_by = result.data.opportunities.map((job: any) => job.created_by);
                const poc_list = result.data.opportunities.map((job: any) => job.poc_member_id);
                const memberList = await bulkMemberMap([...created_by, ...poc_list]);
                const memberMap = new Map();
                memberList.forEach((member: any) => {
                    memberMap.set(member.member_id, member);
                });
                result.data.opportunities = result.data.opportunities.map((job: any) => {
                    job.created_by = memberMap.get(job.created_by) || job.created_by;
                    job.poc_member_id = memberMap.get(job.poc_member_id) || job.poc_member_id;
                    job.department = depMap.get(job.department) || '';
                    return job;
                });
            }
            return new FetchSuccess(res, 'OPPORTUNITIES', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving opportunities'));
        }
    };

    getJobsForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 10;
            const offset = (parseInt(page) - 1) * limit;
            const result = await axios.post(`${process.env.SERVICE_JOB}/job/list/${req.params.daoId}`, {
                limit: limit,
                offset: offset,
            });

            if (result.data.opportunities) {
                const departments = result.data.opportunities
                    .filter((job: any) => job.department)
                    .map((job: any) => {
                        return {
                            dao_id: job.dao_id,
                            department_id: job.department,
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

                const created_by = result.data.opportunities.map((job: any) => job.created_by);
                const poc_list = result.data.opportunities.map((job: any) => job.poc_member_id);
                const memberList = await bulkMemberMap([...created_by, ...poc_list]);
                const memberMap = new Map();
                memberList.forEach((member: any) => {
                    memberMap.set(member.member_id, member);
                });
                result.data.opportunities = result.data.opportunities.map((job: any) => {
                    job.created_by = memberMap.get(job.created_by) || job.created_by;
                    job.poc_member_id = memberMap.get(job.poc_member_id) || job.poc_member_id;
                    job.department = depMap.get(job.department) || '';
                    return job;
                });
            }
            return new FetchSuccess(res, 'OPPORTUNITIES', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving opportunities'));
        }
    };

    getPublicJobs = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const page: string = req.query.page ? (req.query.page as string) : '1';
            const limit = 10;
            const offset = (parseInt(page) - 1) * limit;
            const result: any = await axios.post(`${process.env.SERVICE_JOB}/job/publiclist`, {
                limit: limit,
                offset: offset,
            });

            if (result.data.opportunities) {
                const departments = result.data.opportunities
                    .filter((job: any) => job.department)
                    .map((job: any) => {
                        return {
                            dao_id: job.dao_id,
                            department_id: job.department,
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

                const created_by = result.data.opportunities.map((job: any) => job.created_by);
                const poc_list = result.data.opportunities.map((job: any) => job.poc_member_id);
                const memberList = await bulkMemberMap([...created_by, ...poc_list]);
                const memberMap = new Map();
                memberList.forEach((member: any) => {
                    memberMap.set(member.member_id, member);
                });
                result.data.opportunities = result.data.opportunities.map((job: any) => {
                    job.created_by = memberMap.get(job.created_by) || job.created_by;
                    job.poc_member_id = memberMap.get(job.poc_member_id) || job.poc_member_id;
                    job.department = depMap.get(job.department) || '';
                    return job;
                });
            }
            return new FetchSuccess(res, 'OPPORTUNITIES', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving opportunities'));
        }
    };

    deleteJob = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.delete(`${process.env.SERVICE_JOB}/job/delete/${req.params.jobId}`);
            return new DeleteSuccess(res, 'OPPORTUNITY', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting an opportunity'));
        }
    };

    listProjectJobsForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const user_dao_ids: string[] = req.body.userDAOIds;
            const filter: JobFilter = req.body.filter;
            const result = await axios.post(`${process.env.SERVICE_JOB}/job/search/project`, {
                user_dao_ids: user_dao_ids,
                filter: filter,
            });

            if (result.data.opportunities) {
                const departments = result.data.opportunities
                    .filter((job: any) => job.department)
                    .map((job: any) => {
                        return {
                            dao_id: job.dao_id,
                            department_id: job.department,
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

                const created_by = result.data.opportunities.map((job: any) => job.created_by);
                const poc_list = result.data.opportunities.map((job: any) => job.poc_member_id);
                const memberList = await bulkMemberMap([...created_by, ...poc_list]);
                const memberMap = new Map();
                memberList.forEach((member: any) => {
                    memberMap.set(member.member_id, member);
                });
                result.data.opportunities = result.data.opportunities.map((job: any) => {
                    job.created_by = memberMap.get(job.created_by) || job.created_by;
                    job.poc_member_id = memberMap.get(job.poc_member_id) || job.poc_member_id;
                    job.department = depMap.get(job.department) || '';
                    return job;
                });
            }
            return new FetchSuccess(res, 'JOBS', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving Jobs'));
        }
    };

    listTaskJobsForMember = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const user_dao_ids: string[] = req.body.userDAOIds;
            const filter: JobFilter = req.body.filter;
            const result = await axios.post(`${process.env.SERVICE_JOB}/job/search/task`, {
                user_dao_ids: user_dao_ids,
                filter: filter,
            });

            if (result.data.opportunities) {
                const departments = result.data.opportunities
                    .filter((job: any) => job.department)
                    .map((job: any) => {
                        return {
                            dao_id: job.dao_id,
                            department_id: job.department,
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
                const created_by = result.data.opportunities.map((job: any) => job.created_by);
                const poc_list = result.data.opportunities.map((job: any) => job.poc_member_id);
                const memberList = await bulkMemberMap([...created_by, ...poc_list]);
                const memberMap = new Map();
                memberList.forEach((member: any) => {
                    memberMap.set(member.member_id, member);
                });
                result.data.opportunities = result.data.opportunities.map((job: any) => {
                    job.created_by = memberMap.get(job.created_by) || job.created_by;
                    job.poc_member_id = memberMap.get(job.poc_member_id) || job.poc_member_id;
                    job.department = depMap.get(job.department) || '';
                    return job;
                });
            }

            return new FetchSuccess(res, 'JOBS', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while retrieving Jobs'));
        }
    };

    getJobFiles = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/job/${req.params.jobId}`);

            const jobfiles = await axios.get(`${process.env.SERVICE_JOB}/jobfile/list/${req.params.jobId}`);

            if (result.data.opportunity) {
                console.log("here");
                
                const job = result.data.opportunity;

                const depMap = new Map();
                const departmentResponse = await axios.get(`${process.env.SERVICE_DAO}/department/list/${job.dao_id}`);

                departmentResponse.data.forEach((dep: any) => {
                    if (dep.department_id === job.department) {
                        depMap.set(dep.department_id, dep.name);
                    }
                });

                const created_by = result.data.opportunity.created_by;
                const poc_list = result.data.opportunity.poc_member_id;
                const memberList = await bulkMemberMap([...[created_by], ...[poc_list]]);
                const memberMap = new Map();
                memberList.forEach((member: any) => {
                    memberMap.set(member.member_id, member);
                });

                job.created_by = memberMap.get(job.created_by) || job.created_by;
                job.poc_member_id = memberMap.get(job.poc_member_id) || job.poc_member_id;
                job.department = depMap.get(job.department) || '';
                console.log(job);
            }      
            if (result.data.opportunity) {
                res.status(200).send({
                    message: 'OPPORTUNITY Found Successfully',
                    data: result.data.opportunity,
                    jobfiles: jobfiles.data,
                });
            } else {
                res.status(400).send({ message: 'OPPORTUNITY Not Found', data: [], jobfiles: jobfiles.data });
            }
        } catch (err: any) {
            next(new ErrorException(err, 'Error while fetching jobFiles for Job'));
        }
    };
}
