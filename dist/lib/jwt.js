"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateJWT = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const generateJWT = (wallet_address, discord_id) => {
    return jsonwebtoken_1.default.sign({
        wallet_address,
        discord_id,
    }, process.env.JWT_KEY);
};
exports.generateJWT = generateJWT;
