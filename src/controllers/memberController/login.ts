import axios from 'axios';
import { Request, Response } from 'express';
import { generateNonce } from 'siwe';
import { mapRolesToUsers } from '../../lib/helpers';
import { generateJWT } from '../../lib/jwt';

export class LoginController {
  getNonce = async (req: Request, res: Response) => {
    const nonce = generateNonce();
    res.setHeader('Content-Type', 'text/plain');
    res
      .cookie('siwe-nonce', nonce, {
        sameSite: 'none',
        secure: true,
      })
      .status(200)
      .send(nonce);
  };

  login = async (req: Request, res: Response) => {
    const wallet_address: string = req.body.wallet_address;

    let existingMember: any;
    let discord_data: any;
    try {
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
      // let message = new SiweMessage(req.body.message);
      // const fields = await message.validate(req.body.signature);

      // if (!('siwe-nonce' in req.cookies) || req.cookies['siwe-nonce'] !== fields.nonce) {
      //   res.status(422).json({
      //     message: `Invalid nonce.`,
      //   });
      //   return;
      // }

      try {
        existingMember = await axios.get(`${process.env.SERVICE_MEMBER}/member/searchbywallet/${wallet_address}`);
      } catch (err: any) {
        if (err.response) {
          return res.status(404).send({
            message: 'Member with wallet address not found!',
            error: err.response.data,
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
          discord_data = null;
        } else {
          return res.status(500).send({
            message: 'Error while requesting data',
            error: JSON.stringify(err),
          });
        }
      }

      if (discord_data.data) {
        const result = await mapRolesToUsers(discord_data.data);
        discord_data.data = result;
      }

      const memberJWT = generateJWT(wallet_address, existingMember!.data.member.discord.id);

      res
        .cookie('jwt', memberJWT, {
          httpOnly: true,
          sameSite: 'none',
          secure: true,
        })
        .status(200)
        .send({
          message: 'Successfully fetched member',
          data: { member: existingMember.data, guildData: discord_data?.data },
        });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while login a member', error: err.response.data });
      } else {
        res.status(500).send({
          message: 'Error while requesting data',
          error: JSON.stringify(err),
        });
      }
    }
  };

  logout = async (req: Request, res: Response) => {
    res.clearCookie('jwt');
    res.status(200).send({ message: 'Successfully logged out' });
  };
}
