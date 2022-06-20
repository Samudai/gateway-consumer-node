import axios from 'axios';
import express, { Request, Response } from 'express';
import { body } from 'express-validator';
import jwt from 'jsonwebtoken';
import { SiweMessage } from 'siwe';
import { mapRolesToUsers } from '../../lib/helpers';
import { Member } from '../../utils/types';

const router = express.Router();

/**
 * @api {get} /api/member/signup Signup a user
 * @apiName Signup
 * @apiGroup AccessManagement
 * @apiVersion 1.0.0
 * @apiDescription Signup a user
 */
router.post('/api/member/signup', async (req: Request, res: Response) => {
  const member: Member = req.body.member;
  let existingMember: any;
  let discord_data: any;
  try {
    if (!req.body.message) {
      res.status(422).json({
        message: 'Expected prepareMessage object as body.',
      });
      return;
    }
    if (!req.body.signature) {
      res.status(422).json({
        message: 'Expected signature in body.',
      });
      return;
    }
    const message = new SiweMessage(req.body.message);
    const fields = await message.validate(req.body.signature);

    if (fields.address !== member.wallet_address) {
      res.status(422).json({
        message: `Invalid wallet address.`,
      });
      return;
    }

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

      try {
        discord_data = await axios.get(
          `${process.env.SERVICE_DISCORD}/discord/guildformember/${existingMember!.data.member.discord.id}`
        );
      } catch (err: any) {
        if (err.response) {
          discord_data = [];
        } else if (err.request) {
          return res.status(500).send({
            message: 'Error while requesting data',
            error: JSON.stringify(err.request),
          });
        }
      }

      if (discord_data) {
        const result = await mapRolesToUsers(discord_data.data);
        discord_data.data = result;
      }

      const memberJWT = jwt.sign(
        {
          wallet_address: member.wallet_address,
          discord_id: member.discord.id,
          siwe: fields,
        },
        process.env.JWT_KEY!
      );

      res
        .cookie('jwt', memberJWT, {
          httpOnly: true,
        })
        .status(201)
        .send({
          message: 'Created member successfully',
          data: { member: existingMember.data.member, guildData: discord_data.data },
        });
    } else {
      return res.status(500).send({ message: 'Error while creating member' });
    }
  } catch (err: any) {
    if (err.response) {
      return res.status(404).send({ message: 'Failed to signup user', error: err.response.data.err });
    } else if (err.request) {
      return res.status(500).send({ error: 'Something went wrong while signing user in' });
    } else {
      return res.status(500).send({ message: 'Error while requesting data', error: JSON.stringify(err) });
    }
  }
});

export { router as signupRouter };
