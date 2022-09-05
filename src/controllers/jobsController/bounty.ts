import { Response, Request } from 'express';
import axios from 'axios';
import { Bounty, BountyFile, BountyFilter } from './utils/types';

export class BountyController {
  create = async (req: Request, res: Response) => {
    try {
      const bounty: Bounty = req.body.bounty;
      const result = await axios.post(`${process.env.SERVICE_JOB}/bounty/create`, {
        bounty: bounty,
      });
      res.status(201).send({ message: 'Bounty Created Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while creating a bounty', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getBountyById = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_JOB}/bounty/${req.params.bountyId}`);
      res.status(200).send({ message: 'Bounty Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving a bounty', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  listBountyForProject = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_JOB}/bounty/list/${req.params.projectId}`);
      res.status(200).send({ message: 'Bounties Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving bounties', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  listCreatedBountyByMember = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_JOB}/bounty/createdby/${req.params.memberId}`);
      res.status(200).send({ message: 'Bounties Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving bounties', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  listForMember = async (req: Request, res: Response) => {
    try {
      const dao_ids: string[] = req.body.dao_ids;
      const filter: BountyFilter = req.body.filter;
      const result = await axios.post(`${process.env.SERVICE_JOB}/bounty/listForMember`, {
        dao_ids: dao_ids,
        filter: filter,
      });
      res.status(200).send({ message: 'Bounties Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving bounties', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  updateBounty = async (req: Request, res: Response) => {
    try {
      const bounty: Bounty = req.body.bounty;
      const result = await axios.post(`${process.env.SERVICE_JOB}/bounty/update`, {
        bounty: bounty,
      });
      res.status(200).send({ message: 'Bounty Updated Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while updating a bounty', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  deleteBounty = async (req: Request, res: Response) => {
    try {
      const result = await axios.delete(`${process.env.SERVICE_JOB}/bounty/${req.params.bountyId}`);
      res.status(200).send({ message: 'Bounty Deleted Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while deleting a bounty', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  bountyFileCreate = async (req: Request, res: Response) => {
    try {
      const bountyFile: BountyFile = req.body.bountyFile;
      const result = await axios.post(`${process.env.SERVICE_JOB}/bountyfile/create`, {
        bountyFile: bountyFile,
      });
      res.status(201).send({ message: 'Bounty File Created Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while creating a bounty file', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getBountyFile = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_JOB}/bountyfile/list/${req.params.bountyId}`);
      res.status(200).send({ message: 'Bounty File Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving a bounty file', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  deleteBountyFile = async (req: Request, res: Response) => {
    try {
      const result = await axios.delete(`${process.env.SERVICE_JOB}/bountyfile/${req.params.bountyFileId}`);
      res.status(200).send({ message: 'Bounty File Deleted Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while deleting a bounty file', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };
}
