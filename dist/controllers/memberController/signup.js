"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SignupController = void 0;
const axios_1 = __importDefault(require("axios"));
const siwe_1 = require("siwe");
const helpers_1 = require("../../lib/helpers");
const jwt_1 = require("../../lib/jwt");
class SignupController {
    constructor() {
        this.signup = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const member = req.body.member;
                let existingMember;
                let discord_data;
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
                const message = new siwe_1.SiweMessage(req.body.message);
                const fields = yield message.validate(req.body.signature);
                if (fields.address !== member.wallet_address) {
                    res.status(422).json({
                        message: `Invalid wallet address.`,
                    });
                    return;
                }
                const result = yield axios_1.default.post(`${process.env.SERVICE_MEMBER}/member/create`, {
                    member,
                });
                if (result.status === 200) {
                    try {
                        existingMember = yield axios_1.default.get(`${process.env.SERVICE_MEMBER}/member/searchbywallet/${member.wallet_address}`);
                    }
                    catch (err) {
                        if (err.response) {
                            return res.status(404).send({
                                message: 'Member with wallet address not found!',
                                error: err.response.data.error,
                            });
                        }
                        else if (err.request) {
                            return res.status(500).send({
                                message: 'Error while requesting data',
                                error: JSON.stringify(err.request),
                            });
                        }
                    }
                    try {
                        discord_data = yield axios_1.default.get(`${process.env.SERVICE_DISCORD}/discord/guildformember/${existingMember.data.member.discord.id}`);
                    }
                    catch (err) {
                        if (err.response) {
                            discord_data = null;
                        }
                        else if (err.request) {
                            return res.status(500).send({
                                message: 'Error while requesting data',
                                error: JSON.stringify(err.request),
                            });
                        }
                    }
                    if (discord_data.data) {
                        const result = yield (0, helpers_1.mapRolesToUsers)(discord_data.data);
                        discord_data.data = result;
                    }
                    const memberJWT = (0, jwt_1.generateJWT)(member.wallet_address, member.discord.id);
                    res
                        .cookie('jwt', memberJWT, {
                        httpOnly: true,
                    })
                        .status(201)
                        .send({
                        message: 'Created member successfully',
                        data: { member: existingMember.data.member, guildData: discord_data.data },
                    });
                }
                else {
                    return res.status(500).send({ message: 'Error while creating member' });
                }
            }
            catch (err) {
                if (err.response) {
                    return res.status(404).send({ message: 'Failed to signup user', error: err.response.data.err });
                }
                else {
                    return res.status(500).send({ message: 'Error while requesting data', error: JSON.stringify(err) });
                }
            }
        });
    }
}
exports.SignupController = SignupController;
