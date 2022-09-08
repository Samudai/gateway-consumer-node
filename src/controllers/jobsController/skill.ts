import { Response, Request } from 'express';
import axios from 'axios';

export class SkillConroller {
  // createSkill = async (req: Request, res: Response) => {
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

  getSkillListForJob = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_JOB}/skill/list/job`);
      res.status(200).send({ message: 'Skill Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving skills', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getSkillListForBounty = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_JOB}/skill/list/bounty`);
      res.status(200).send({ message: 'Skill Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving skills', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  // deleteSkill = async (req: Request, res: Response) => {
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
