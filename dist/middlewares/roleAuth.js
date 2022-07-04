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
exports.memberRoleAuth = exports.adminRoleAuth = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const helpers_1 = require("../lib/helpers");
const adminRoleAuth = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const jwtToken = req.cookies.jwt;
    if (!jwtToken) {
        return next();
    }
    const payload = jsonwebtoken_1.default.verify(req.cookies.jwt, process.env.JWT_KEY);
    const result = yield (0, helpers_1.getAccessRoles)(payload.discord_id, req.query.guildId);
    console.log(result);
    if (!result.admin) {
        return res.status(401).send({ message: 'Member does not have access for this action' });
    }
    next();
});
exports.adminRoleAuth = adminRoleAuth;
const memberRoleAuth = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const jwtToken = req.cookies.jwt;
    if (!jwtToken) {
        return next();
    }
    const payload = jsonwebtoken_1.default.verify(req.cookies.jwt, process.env.JWT_KEY);
    const result = yield (0, helpers_1.getAccessRoles)(payload.discord_id, req.query.guildId);
    console.log(result);
    if (!result.view_access) {
        return res.status(401).send({ message: 'Member does not have access for this action' });
    }
    next();
});
exports.memberRoleAuth = memberRoleAuth;
