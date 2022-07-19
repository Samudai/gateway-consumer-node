import axios from 'axios';
import { Request, Response } from 'express';
import { generateNonce } from 'siwe';
import { mapRolesToUsers } from '../../lib/helpers';
import { generateJWT } from '../../lib/jwt';
import { verifySignature } from '../../lib/verifySignatures';

export class LoginController {
  getNonce = async (req: Request, res: Response) => {
    const nonce = generateNonce();
    res.setHeader('Content-Type', 'text/plain');
    res
      .cookie('nonce', nonce, {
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
    let dao_data: any;
    let nonce: string | null = null;
    console.log(req.body);
    try {
      // if (!req.body.message || !req.body.signature) {
      //   res.status(422).json({
      //     message: 'Expected message and signature',
      //   });
      //   return;
      // } else {
      //   nonce = await verifySignature(req.body.message, req.body.signature, req.body.userAddress, req.body.walletType);
      // }

      // if (!('nonce' in req.cookies) || req.cookies['nonce'] !== nonce) {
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
            message: 'Error while requesting data from member',
            error: JSON.stringify(err.request),
          });
        }
      }

      try {
        discord_data = await axios.get(
          `${process.env.SERVICE_DISCORD}/discord/guildformember/${existingMember!.data.member.discord.id}`
        );
        console.log(discord_data);
      } catch (err: any) {
        if (err.response) {
          discord_data = null;
        } else {
          return res.status(500).send({
            message: 'Error while requesting data from discord',
            error: JSON.stringify(err),
          });
        }
      }

      // try {
      //   dao_data = await axios.get(
      //     `${process.env.SERVICE_DAO}/dao/getbymemberid/${existingMember!.data.member.member_id}`
      //   );
      // } catch (err: any) {
      //   if (err.response) {
      //     dao_data = null;
      //   } else {
      //     return res.status(500).send({
      //       message: 'Error while requesting data from dao',
      //       error: JSON.stringify(err),
      //     });
      //   }
      // }

      // if (discord_data.data) {
      //   const result = await mapRolesToUsers(discord_data.data);
      //   discord_data.data = result;
      // }

      const memberJWT = generateJWT(wallet_address, existingMember!.data.member.discord.id);

      req.session = {
        member: {
          jwt: memberJWT,
        },
      };

      res.status(200).send({
        message: 'Successfully fetched member',
        data: { member: existingMember.data, discordData: discord_data },
      });
    } catch (err: any) {
      console.log(err);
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
