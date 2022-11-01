import axios from 'axios';
import { Request, Response } from 'express';
import { DAOOnboardingFlowStep } from '../../utils/enums';

export class DAODepartmentController {
    createDepartmentOnboarding = async (req: Request, res: Response) => {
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

            return res.status(200).send({
                message: 'Department created successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while creating a department', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    createDepartment = async (req: Request, res: Response) => {
        try {
            const daoId = req.body.daoId;
            const department: string = req.body.department;
            const result = await axios.post(`${process.env.SERVICE_DAO}/department/create`, {
                dao_id: daoId,
                department: department,
            });
            return res.status(200).send({
                message: 'Department created successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while creating a department', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    listDepartmentForDAO = async (req: Request, res: Response) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/department/list/${daoId}`);
            return res.status(200).send({
                message: 'Department fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching a department', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    deleteDepartment = async (req: Request, res: Response) => {
        try {
            const departmentId = req.params.departmentId;
            const result = await axios.delete(`${process.env.SERVICE_DAO}/department/delete/${departmentId}`);
            return res.status(200).send({
                message: 'Department deleted successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while deleting a department', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
