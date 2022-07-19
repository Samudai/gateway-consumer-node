import axios from 'axios';
import { Request, Response } from 'express';
import { generateJWT } from '../../lib/jwt';
import { Member } from '../../utils/types';

export class SignupController {
  signup = async (req: Request, res: Response) => {
    try {
      const member: Member = req.body.member;
      let existingMember: any;
      let dao_data: any;
      let discord_data: any;
      let daoIds: string[] = [];
      let daoRoles: any = {};

      // if (!req.body.message) {
      //   res.status(422).json({
      //     message: 'Expected prepareMessage object as body.',
      //   });
      //   return;
      // }
      // if (!req.body.signature) {
      //   res.status(422).json({
      //     message: 'Expected signature in body.',
      //   });
      //   return;
      // }
      // const message = new SiweMessage(req.body.message);
      // const fields = await message.validate(req.body.signature);

      // if (fields.address !== member.wallet_address) {
      //   res.status(422).json({
      //     message: `Invalid wallet address.`,
      //   });
      //   return;
      // }

      const memberResult = await axios.post(`${process.env.SERVICE_MEMBER}/member/create`, {
        member,
      });
      member.member_id = memberResult.data.member_id;

      if (memberResult.status === 200) {
        try {
          discord_data = await axios.get(`${process.env.SERVICE_DISCORD}/discord/guildformember/${member.discord.id}`);
        } catch (err: any) {
          if (err.response) {
            discord_data = null;
          } else if (err.request) {
            return res.status(500).send({
              message: 'Error while requesting data from discord',
              error: JSON.stringify(err.request),
            });
          }
        }

        if (discord_data) {
          try {
            for (let i = 0; i < discord_data.data.length; i++) {
              const result = await axios.get(
                `${process.env.SERVICE_DAO}/dao/getbyguildid/${discord_data.data[i].guildId}`
              );
              daoIds.push(result.data.dao.dao_id);
              daoRoles[result.data.dao.dao_id] = discord_data.data[i].roles;
            }
          } catch (err) {
            return res.status(500).send({
              message: 'Error while requesting data from dao',
              error: JSON.stringify(err),
            });
          }

          try {
            const members: any = [];
            daoIds.map((daoId: any) => {
              members.push({
                dao_id: daoId,
                member_id: memberResult.data.member_id,
              });
            });

            const result = await axios.post(`${process.env.SERVICE_DAO}/member/createbulk`, {
              members,
            });
          } catch (err) {
            return res.status(500).send({
              message: 'Error while requesting data from dao member',
              error: JSON.stringify(err),
            });
          }

          try {
            const daoMemberRoles: any = [];
            daoIds.map((daoId: any) => {
              daoMemberRoles.push({
                dao_id: daoId,
                member_id: memberResult.data.member_id,
                discord_role_id: daoRoles[daoId],
              });
            });
            const result = await axios.post(`${process.env.SERVICE_DAO}/member/addrolesdiscord`, {
              dao_member_roles: daoMemberRoles,
            });
          } catch (err) {
            return res.status(500).send({
              message: 'Error while requesting data from dao member role',
              error: JSON.stringify(err),
            });
          }

          try {
            dao_data = await axios.get(`${process.env.SERVICE_DAO}/dao/getbymemberid/${memberResult.data.member_id}`);
          } catch (err: any) {
            if (err.response) {
              return res.status(500).send({
                message: 'Error while requesting data',
                error: err.response.data,
              });
            } else {
              return res.status(500).send({
                message: 'Error while requesting data from dao',
                error: JSON.stringify(err),
              });
            }
          }
        }

        const memberJWT = generateJWT(member.wallet_address, memberResult.data.member_id);

        req.session = {
          member: {
            jwt: memberJWT,
          },
        };
        res.status(201).send({
          message: 'Created member successfully',
          data: { member: member, daoData: dao_data.data.dao },
        });
      } else {
        return res.status(500).send({ message: 'Error while creating member' });
      }
    } catch (err: any) {
      if (err.response) {
        return res.status(404).send({ message: 'Failed to signup user', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Error while requesting data', error: JSON.stringify(err) });
      }
    }
  };
}
