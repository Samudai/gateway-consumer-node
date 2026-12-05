import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess } from '../../lib/helper/Responsehandler';
import { DAOOnboardingFlowStep } from '../../utils/enums';

export class DAODepartmentController {
    /**
     * A type
     * @typedef {object} createDepartmentOnboarding
     * @property {string} dao_id.required - The dao_id
     * @property {Array<string>} departments.required - The departments
     */

    /**
     * POST /api/dao/department/onboarding/createbulk
     * @summary createDepartmentOnboarding
     * @tags dao
     * @security BasicAuth
     * @param {createDepartmentOnboarding} request.body.required - createDepartmentOnboarding type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createDepartmentOnboarding = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.body.daoId;
            const departments: string[] = req.body.departments;
            const result = await axios.post(`${process.env.SERVICE_DAO}/department/createbulk`, {
                dao_id: daoId,
                departments,
            });

            const onboardingResult = await axios.post(`${process.env.SERVICE_ACTIVITY}/onboarding/add`, {
                link_id: daoId,
                step_id: DAOOnboardingFlowStep.DEPARTMENTS,
                value: {
                    departments,
                },
            });

            return new CreateSuccess(res, 'DEPARTMENT ONBOARDING', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a department onboarding'));
        }
    };

    /**
     * A type
     * @typedef {object} createDepartment
     * @property {string} dao_id.required - The dao_id
     * @property {string} department.required - The departments
     */

    /**
     * POST /api/dao/department/create
     * @summary createDepartment
     * @tags dao
     * @security BasicAuth
     * @param {createDepartment} request.body.required - createDepartment type
     * @return {object} 200 - success response object
     * @return {object} 500 - Internal error response
     */
    createDepartment = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.body.daoId;
            const department: string = req.body.department;
            const result = await axios.post(`${process.env.SERVICE_DAO}/department/create`, {
                dao_id: daoId,
                department: department,
            });
            return new CreateSuccess(res, 'DEPARTMENT', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while creating a department'));
        }
    };

    /**
     * GET /api/dao/department/get/{daoId}
     * @summary listDepartmentForDAO
     * @tags dao
     * @security BasicAuth
     * @param {string} daoId.path - Enter a daoId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    listDepartmentForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/department/list/${daoId}`);
            return new FetchSuccess(res, 'DEPARTMENT', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while fetching a department'));
        }
    };

    /**
     * DELETE /api/dao/department/get/{daoId}
     * @summary deleteDepartment
     * @tags dao
     * @security BasicAuth
     * @param {string} departmentId.path - Enter a departmentId
     * @return {object} 200 - A success response - application/json
     * @return {object} 500 - Internal error response
     */
    deleteDepartment = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const departmentId = req.params.departmentId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/department/delete/${departmentId}`);
            return new DeleteSuccess(res, 'DEPARMENT', result);
        } catch (err: any) {
            return next(new ErrorException(err, 'Error while deleting a department'));
        }
    };
}
