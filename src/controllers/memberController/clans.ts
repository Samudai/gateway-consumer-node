import axios from 'axios';
import { Request, Response } from 'express';
import { ClanRole } from './utils/enums';
import { Clan, ClanInvite, ClanMember } from './utils/types';

export class ClansController {
    createClan = async (req: Request, res: Response) => {
        try {
            const clan: Clan = req.body.clan;

            const result = await axios.post(`${process.env.SERVICE_MEMBER}/clan/create`, {
                clan,
            });

            if (result.status === 200) {
                const clanMember: ClanMember = {
                    clan_id: result.data.clan_id,
                    member_id: clan.created_by,
                    role: ClanRole.OWNER,
                    notification: true,
                };

                const memberResult = await axios.post(`${process.env.SERVICE_MEMBER}/clan/addmember`, {
                    clan_member: clanMember,
                });
            }

            res.status(201).send({
                message: 'Clan created successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while creating a clan', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    addClanMember = async (req: Request, res: Response) => {
        try {
            const clan_member: ClanMember = req.body.clanMember;

            const result = await axios.post(`${process.env.SERVICE_MEMBER}/clan/addmember`, {
                clan_member,
            });

            res.status(201).send({
                message: 'Clan member added successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while adding clan member', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getClan = async (req: Request, res: Response) => {
        try {
            const clanId = req.params.clanId;

            const result = await axios.get(`${process.env.SERVICE_MEMBER}/clan/${clanId}`);

            res.status(200).send({
                message: 'Clan fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching clan', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateClan = async (req: Request, res: Response) => {
        try {
            const clan: Clan = req.body.clan;

            const result = await axios.put(`${process.env.SERVICE_MEMBER}/clan/update`, {
                clan,
            });

            res.status(200).send({
                message: 'Clan updated successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating clan', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    deleteClan = async (req: Request, res: Response) => {
        try {
            const clanId = req.params.clanId;

            const result = await axios.delete(`${process.env.SERVICE_MEMBER}/clan/${clanId}`);

            res.status(200).send({
                message: 'Clan deleted successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while deleting clan', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    removeClanMember = async (req: Request, res: Response) => {
        try {
            const member_id: string = req.params.memberId;
            const clan_id: string = req.params.clanId;

            const result = await axios.delete(
                `${process.env.SERVICE_MEMBER}/clan/removemember/${clan_id}/${member_id}`
            );

            res.status(200).send({
                message: 'Clan member removed successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while removing clan member', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getClansByMember = async (req: Request, res: Response) => {
        try {
            const memberId = req.params.memberId;

            const result = await axios.get(`${process.env.SERVICE_MEMBER}/clan/bymember/${memberId}`);

            res.status(200).send({
                message: 'Clans fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching clans', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    //Clan invites

    createClanInvite = async (req: Request, res: Response) => {
        try {
            const clan_invite: ClanInvite = req.body.clanInvite;

            const result = await axios.post(`${process.env.SERVICE_MEMBER}/claninvite/create`, {
                clan_invite,
            });

            res.status(201).send({
                message: 'Clan invite created successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while creating clan invite', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getClanInvite = async (req: Request, res: Response) => {
        try {
            const clanId = req.params.clanId;

            const result = await axios.get(`${process.env.SERVICE_MEMBER}/claninvite/list/${clanId}`);

            res.status(200).send({
                message: 'Clan invite fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching clan invite', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    updateClanInvite = async (req: Request, res: Response) => {
        try {
            const clanInvite: ClanInvite = req.body.clanInvite;

            const result = await axios.put(`${process.env.SERVICE_MEMBER}/claninvite/update`, {
                clanInvite,
            });

            res.status(200).send({
                message: 'Clan invite updated successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while updating clan invite', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    getClanInviteForReceiver = async (req: Request, res: Response) => {
        try {
            const receiverId = req.params.receiverId;

            const result = await axios.get(`${process.env.SERVICE_MEMBER}/claninvite/byreceiverid/${receiverId}`);

            res.status(200).send({
                message: 'Clan invite fetched successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while fetching clan invite', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };

    deleteClanInvite = async (req: Request, res: Response) => {
        try {
            const clanInviteId = req.params.clanInviteId;

            const result = await axios.delete(`${process.env.SERVICE_MEMBER}/claninvite/delete/${clanInviteId}`);

            res.status(200).send({
                message: 'Clan invite deleted successfully',
                data: result.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res
                    .status(err.response.status)
                    .send({ message: 'Something went wrong while deleting clan invite', error: err.response.data });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
