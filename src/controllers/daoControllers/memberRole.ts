import { Response, Request } from 'express';
import axios from 'axios';
import { DAOMemberRole } from './utils/types';

export class MemberRoleController {
  create = async (req: Request, res: Response) => {
    try {
      const member_role: DAOMemberRole = req.body.memberRole;
      const result = await axios.post(`${process.env.SERVICE_DAO}/memberrole/create`, {
        member_role: member_role,
      });
      return res.status(200).send({
        message: 'MemberRole created successfully',
        data: result.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while creating a MemberRole', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  delete = async (req: Request, res: Response) => {
    try {
      const member_role_id = req.params.memberRoleId;
      const result = await axios.delete(`${process.env.SERVICE_DAO}/memberrole/delete/${member_role_id}`);
      return res.status(200).send({
        message: 'MemberRole deleted successfully',
        data: result.data,
      });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while deleting a MemberRole', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };
}
