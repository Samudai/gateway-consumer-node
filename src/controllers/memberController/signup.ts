import axios from 'axios';
import { Request, Response } from 'express';
import { SiweMessage } from 'siwe';
import { mapRolesToUsers } from '../../lib/helpers';
import { generateJWT } from '../../lib/jwt';
import { Member } from '../../utils/types';

export class SignupController {
  signup = async (req: Request, res: Response) => {
    try {
      const member: Member = req.body.member;
      let existingMember: any;
      let dao_data: any;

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

      const result = await axios.post(`${process.env.SERVICE_MEMBER}/member/create`, {
        member,
      });

      if (result.status === 200) {
        try {
          existingMember = await axios.get(
            `${process.env.SERVICE_MEMBER}/member/searchbywallet/${member.wallet_address}`
          );
        } catch (err: any) {
          if (err.response) {
            return res.status(404).send({
              message: 'Member with wallet address not found!',
              error: err.response.data.error,
            });
          } else if (err.request) {
            return res.status(500).send({
              message: 'Error while requesting data',
              error: JSON.stringify(err.request),
            });
          }
        }

        // try {
        //   discord_data = await axios.get(
        //     `${process.env.SERVICE_DISCORD}/discord/guildformember/${existingMember!.data.member.discord.id}`
        //   );
        // } catch (err: any) {
        //   if (err.response) {
        //     discord_data = null;
        //   } else if (err.request) {
        //     return res.status(500).send({
        //       message: 'Error while requesting data',
        //       error: JSON.stringify(err.request),
        //     });
        //   }
        // }

        try {
          dao_data = await axios.get(
            `${process.env.SERVICE_DAO}/dao/getbymemberid/${existingMember!.data.member.member_id}`
          );
        } catch (err: any) {
          if (err.response) {
            dao_data = null;
          } else {
            return res.status(500).send({
              message: 'Error while requesting data from dao',
              error: JSON.stringify(err),
            });
          }
        }

        // if (discord_data.data) {
        //   const result = await mapRolesToUsers(discord_data.data);
        //   discord_data.data = result;
        // }

        const memberJWT = generateJWT(member.wallet_address, member.discord.id);

        res
          .cookie('jwt', memberJWT, {
            httpOnly: true,
            sameSite: 'none',
            secure: true,
          })
          .status(201)
          .send({
            message: 'Created member successfully',
            data: { member: existingMember.data.member, daoData: dao_data.data },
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
