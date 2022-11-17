import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { FetchSuccess } from '../../helper/SuccessHandler';

export class SkillConroller {
    // createSkill = async (req: Request, res: Response, next: NextFunction) => {
    //   try {
    //     const skill: Skill = req.body.skill;
    //     const result = await axios.post(`${process.env.SERVICE_JOB}/skill/create`, {
    //       skill: skill,
    //     });
    //     res.status(201).send({ message: 'Skill Created Successfully', data: result.data });
    //   } catch (err: any) {
    //     if (err.response) {
    //       return res
    //         .status(err.response.status)
    //         .send({ message: 'Something went wrong while creating a skill', error: err.response.data });
    //     } else {
    //       return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    //     }
    //   }
    // };

    getSkillListForJob = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/skill/list/job`);
            next(new FetchSuccess(result, 'SKILL'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while retrieving skills'));
        }
    };

    getSkillListForBounty = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await axios.get(`${process.env.SERVICE_JOB}/skill/list/bounty`);
            next(new FetchSuccess(result, 'SKILL'));
        } catch (err: any) {
            next(new ErrorException(err, 'Something went wrong while retrieving skills'));
        }
    };

    // deleteSkill = async (req: Request, res: Response, next: NextFunction) => {
    //   try {
    //     const result = await axios.delete(`${process.env.SERVICE_JOB}/skill/delete/${req.params.skillId}`);
    //     res.status(200).send({ message: 'Skill Deleted Successfully', data: result.data });
    //   } catch (err: any) {
    //     if (err.response) {
    //       return res
    //         .status(err.response.status)
    //         .send({ message: 'Something went wrong while deleting a skill', error: err.response.data });
    //     } else {
    //       return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
    //     }
    //   }
    // };
}
