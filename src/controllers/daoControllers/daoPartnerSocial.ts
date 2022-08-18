// import { Request, Response } from 'express';
// import axios from 'axios';
// import { DAOPartnerSocial } from '../../utils/types';

// export class DAOPartnerSocialController {
//   createPartnerSocial = async (req: Request, res: Response) => {
//     try {
//       const partnerSocial: DAOPartnerSocial = req.body.partnerSocial;
//       const result = await axios.post(`${process.env.SERVICE_DAO}/partner_social/create`, {
//         partner_social: partnerSocial,
//       });
//       return res.status(200).send({
//         message: 'DAO partner social created successfully',
//         data: result.data,
//       });
//     } catch (err: any) {
//       if (err.response) {
//         return res.status(err.response.status).send({
//           message: 'Something went wrong while creating DAO partner social',
//           error: err.response.data,
//         });
//       } else {
//         return res.status(500).send({
//           message: 'Internal server error',
//           error: JSON.stringify(err),
//         });
//       }
//     }
//   };

//   getPartnerSocial = async (req: Request, res: Response) => {
//     try {
//       const daoId = req.params.daoId;
//       const result = await axios.get(`${process.env.SERVICE_DAO}/partner_social/list/${daoId}`);
//       return res.status(200).send({
//         message: 'DAO partner social fetched successfully',
//         data: result.data,
//       });
//     } catch (err: any) {
//       if (err.response) {
//         return res.status(err.response.status).send({
//           message: 'Something went wrong while fetching DAO partner social',
//           error: err.response.data,
//         });
//       } else {
//         return res.status(500).send({
//           message: 'Internal server error',
//           error: JSON.stringify(err),
//         });
//       }
//     }
//   };

//   updatePartnerSocial = async (req: Request, res: Response) => {
//     try {
//       const partnerSocial: DAOPartnerSocial = req.body.partnerSocial;
//       const result = await axios.put(`${process.env.SERVICE_DAO}/partner_social/update`, {
//         partnerSocial: partnerSocial,
//       });
//       return res.status(200).send({
//         message: 'DAO partner social updated successfully',
//         data: result.data,
//       });
//     } catch (err: any) {
//       if (err.response) {
//         return res.status(err.response.status).send({
//           message: 'Something went wrong while updating DAO partner social',
//           error: err.response.data,
//         });
//       } else {
//         return res.status(500).send({
//           message: 'Internal server error',
//           error: JSON.stringify(err),
//         });
//       }
//     }
//   };

//   deletePartnerSocial = async (req: Request, res: Response) => {
//     try {
//       const partnerSocialId = req.params.partnerSocialId;
//       const daoId = req.params.daoId;
//       const result = await axios.delete(`${process.env.SERVICE_DAO}/partner_social/delete/${daoId}/${partnerSocialId}`);
//       return res.status(200).send({
//         message: 'DAO partner social deleted successfully',
//         data: result.data,
//       });
//     } catch (err: any) {
//       if (err.response) {
//         return res.status(err.response.status).send({
//           message: 'Something went wrong while deleting DAO partner social',
//           error: err.response.data,
//         });
//       } else {
//         return res.status(500).send({
//           message: 'Internal server error',
//           error: JSON.stringify(err),
//         });
//       }
//     }
//   };
// }
