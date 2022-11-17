import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { CreateSuccess, DeleteSuccess, FetchSuccess } from '../../helper/SuccessHandler';
import { DAOOnboardingFlowStep } from '../../utils/enums';

export class DAODepartmentController {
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

            next(new CreateSuccess(result, 'DEPARTMENT ONBOARDING'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a department onboarding'));
        }
    };

    createDepartment = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.body.daoId;
            const department: string = req.body.department;
            const result = await axios.post(`${process.env.SERVICE_DAO}/department/create`, {
                dao_id: daoId,
                department: department,
            });
            next(new CreateSuccess(result, 'DEPARTMENT'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while creating a department'));
        }
    };

    listDepartmentForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/department/list/${daoId}`);
            next(new FetchSuccess(result, 'DEPARTMENT'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while fetching a department'));
        }
    };

    deleteDepartment = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const departmentId = req.params.departmentId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/department/delete/${departmentId}`);
            next(new DeleteSuccess(result, 'DEPARMENT'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while deleting a department'));
        }
    };
}
