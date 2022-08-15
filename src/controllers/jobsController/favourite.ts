import { Response, Request } from 'express';
import axios from 'axios';
import { JobFavourtie } from '../../utils/types';

export class JobsFavouriteController {
  create = async (req: Request, res: Response) => {
    try {
      const favourtie: JobFavourtie = req.body.favourtie;
      const result = await axios.post(`${process.env.SERVICE_JOB}/favourite/create`, {
        favourtie,
      });
      res.status(201).send({ message: 'Favourite Created Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while creating a favourite', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getFavouriteForMember = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_JOB}/favourite/bymemberid/${req.params.memberId}`);
      res.status(200).send({ message: 'Favourite Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving a favourite', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  deleteFavourite = async (req: Request, res: Response) => {
    try {
      const result = await axios.delete(`${process.env.SERVICE_JOB}/favourite/delete/${req.params.favouriteId}`);
      res.status(200).send({ message: 'Favourite Deleted Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while deleting a favourite', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getCountForJob = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_JOB}/favourite/countbyjob/${req.params.jobId}`);
      res.status(200).send({ message: 'Favourite Count Retrieved Successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while retrieving a favourite count', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };
}
