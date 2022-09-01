import { Response, Request } from 'express';
import axios from 'axios';
import { DAOCollaboration } from '../../utils/types';

export class DAOCollaborationController {
  create = async (req: Request, res: Response) => {
    try {
      const collaboration: DAOCollaboration = req.body.collaboration;
      const result = await axios.post(`${process.env.SERVICE_DAO}/collaboration/create`, {
        collaboration: collaboration,
      });

      return res.status(200).send({
        message: 'DAO collaboration created successfully',
        data: result.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while creating a dao collaboration', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  listForDAO = async (req: Request, res: Response) => {
    try {
      const daoId = req.params.daoId;
      const result = await axios.get(`${process.env.SERVICE_DAO}/collaboration/list/${daoId}`);
      return res.status(200).send({
        message: 'DAO collaboration fetched successfully',
        data: result.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while fetching a dao collaboration', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  deleteCollaboration = async (req: Request, res: Response) => {
    try {
      const collaborationId = req.params.collaborationId;
      const result = await axios.delete(`${process.env.SERVICE_DAO}/collaboration/delete/${collaborationId}`);
      return res.status(200).send({
        message: 'DAO collaboration deleted successfully',
        data: result.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while deleting a dao collaboration', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };
}
