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
exports.LoginController = void 0;
const axios_1 = __importDefault(require("axios"));
const siwe_1 = require("siwe");
const helpers_1 = require("../../lib/helpers");
const jwt_1 = require("../../lib/jwt");
class LoginController {
    constructor() {
        this.getNonce = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const nonce = (0, siwe_1.generateNonce)();
            res.setHeader('Content-Type', 'text/plain');
            res
                .cookie('siwe-nonce', nonce, {
                sameSite: 'strict',
            })
                .status(200)
                .send(nonce);
        });
        this.login = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const wallet_address = req.body.wallet_address;
            let existingMember;
            let discord_data;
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
                    existingMember = yield axios_1.default.get(`${process.env.SERVICE_MEMBER}/member/searchbywallet/${wallet_address}`);
                }
                catch (err) {
                    if (err.response) {
                        return res.status(404).send({
                            message: 'Member with wallet address not found!',
                            error: err.response.data,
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
                    else {
                        return res.status(500).send({
                            message: 'Error while requesting data',
                            error: JSON.stringify(err),
                        });
                    }
                }
                if (discord_data.data) {
                    const result = yield (0, helpers_1.mapRolesToUsers)(discord_data.data);
                    discord_data.data = result;
                }
                const memberJWT = (0, jwt_1.generateJWT)(wallet_address, existingMember.data.member.discord.id);
                res
                    .cookie('jwt', memberJWT, {
                    httpOnly: true,
                })
                    .status(200)
                    .send({
                    message: 'Successfully fetched member',
                    data: { member: existingMember.data, guildData: discord_data === null || discord_data === void 0 ? void 0 : discord_data.data },
                });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while login a member', error: err.response.data });
                }
                else {
                    res.status(500).send({
                        message: 'Error while requesting data',
                        error: JSON.stringify(err),
                    });
                }
            }
        });
        this.logout = (req, res) => __awaiter(this, void 0, void 0, function* () {
            res.clearCookie('jwt');
            res.status(200).send({ message: 'Successfully logged out' });
        });
    }
}
exports.LoginController = LoginController;
