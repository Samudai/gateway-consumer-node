// import { Request, Response } from 'express';
// import axios from 'axios';
// import { DAOPartner } from '../../utils/types';

// export class DAOPartnerController {
//   createPartner = async (req: Request, res: Response) => {
//     try {
//       const daoPartner: DAOPartner = req.body.daoPartner;
//       const result = await axios.post(`${process.env.SERVICE_DAO}/partner/create`, {
//         partner: daoPartner,
//       });

//       return res.status(200).send({
//         message: 'Partner created successfully',
//         data: result.data,
//       });
//     } catch (err: any) {
//       if (err.response) {
//         return res
//           .status(err.response.status)
//           .send({ message: 'Something went wrong while creating a partner', error: err.response.data });
//       } else {
//         return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
//       }
//     }
//   };

//   getPartner = async (req: Request, res: Response) => {
//     try {
//       const daoId = req.params.daoId;
//       const result = await axios.get(`${process.env.SERVICE_DAO}/partner/list/${daoId}`);
//       return res.status(200).send({
//         message: 'Partner fetched successfully',
//         data: result.data,
//       });
//     } catch (err: any) {
//       if (err.response) {
//         return res
//           .status(err.response.status)
//           .send({ message: 'Something went wrong while fetching a partner', error: err.response.data });
//       } else {
//         return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
//       }
//     }
//   };

//   deletePartner = async (req: Request, res: Response) => {
//     try {
//       const daoId = req.params.daoId;
//       const partnerId = req.params.partnerId;
//       const result = await axios.delete(`${process.env.SERVICE_DAO}/partner/delete/${daoId}/${partnerId}`);
//       return res.status(200).send({
//         message: 'Partner deleted successfully',
//         data: result.data,
//       });
//     } catch (err: any) {
//       if (err.response) {
//         return res
//           .status(err.response.status)
//           .send({ message: 'Something went wrong while deleting a partner', error: err.response.data });
//       } else {
//         return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
//       }
//     }
//   };
// }
