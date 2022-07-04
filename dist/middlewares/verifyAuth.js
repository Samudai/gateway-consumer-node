"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyAuth = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const authError_1 = require("../errors/authError");
const verifyAuth = (req, res, next) => {
    const jwtToken = req.cookies.jwt;
    if (!jwtToken) {
        return next();
    }
    try {
        const payload = jsonwebtoken_1.default.verify(jwtToken, process.env.JWT_KEY);
        // if (payload.siwe.expirationTime && Date.parse(payload.siwe.expirationTime) >= Date.now()) {
        //   throw new NotAuthorisedError('Invalid token, User is not Authorized');
        // }
        req.currentMember = payload;
    }
    catch (err) {
        throw new authError_1.NotAuthorisedError('Invalid token, User is not Authorized');
    }
    next();
};
exports.verifyAuth = verifyAuth;
