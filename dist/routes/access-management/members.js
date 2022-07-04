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
exports.memberRouter = void 0;
const axios_1 = __importDefault(require("axios"));
const express_1 = __importDefault(require("express"));
const requireAuth_1 = require("../../middlewares/requireAuth");
const roleAuth_1 = require("../../middlewares/roleAuth");
const verifyAuth_1 = require("../../middlewares/verifyAuth");
const router = express_1.default.Router();
exports.memberRouter = router;
/**
 * @api {get} /api/member/searchbyid/:member_id Get Member by ID
 * @apiName GetMemberById
 * @apiGroup AccessManagement
 * @apiVersion 1.0.0
 * @apiDescription Get Member by ID
 */
router.get('/api/member/searchbyid/:member_id', roleAuth_1.adminRoleAuth, verifyAuth_1.verifyAuth, requireAuth_1.requireAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const member_id = req.params.member_id;
    try {
        const member = yield axios_1.default.get(`${process.env.SERVICE_MEMBER}/member/${member_id}`);
        res.status(200).send({ message: 'Fetched member data successfully', data: member.data });
    }
    catch (err) {
        if (err.response) {
            return res.status(err.response.status).send({
                message: 'Member with ID not found!',
                error: err.response.data.error,
            });
        }
        else {
            return res.status(500).send({
                message: 'Error while requesting data',
                error: JSON.stringify(err),
            });
        }
    }
}));
/**
 * @api {get} /api/member/searchbywallet/:wallet_address Get Member by Wallet Address
 * @apiName GetMemberByWalletAddress
 * @apiGroup AccessManagement
 * @apiVersion 1.0.0
 * @apiDescription Get Member by Wallet Address
 */
router.get('/api/member/searchbywallet/:wallet_address', verifyAuth_1.verifyAuth, requireAuth_1.requireAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const wallet_address = req.params.wallet_address;
        const member = yield axios_1.default.get(`${process.env.SERVICE_MEMBER}/member/searchbywallet/${wallet_address}`);
        res.status(200).send({ message: 'Fetched member data successfully', data: member.data });
    }
    catch (err) {
        if (err.response) {
            return res.status(err.response.status).send({
                message: 'Member with wallet address not found!',
                error: err.response.data.error,
            });
        }
        else {
            return res.status(500).send({
                message: 'Error while requesting data',
                error: JSON.stringify(err),
            });
        }
    }
}));
/**
 * @api {post} /api/member/update Update a member
 * @apiName UpdateMember
 * @apiGroup AccessManagement
 * @apiVersion 1.0.0
 * @apiDescription Update a member
 */
router.post('/api/member/update', verifyAuth_1.verifyAuth, requireAuth_1.requireAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const member = req.body.member;
        const result = yield axios_1.default.post(`${process.env.SERVICE_MEMBER}/member/update`, {
            member,
        });
        res.status(200).send({ message: 'Updated member data successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res.status(err.response.status).send({
                message: 'Error while updating member data',
                error: err.response.data.error,
            });
        }
        else {
            return res.status(500).send({
                message: 'Error while requesting data',
                error: JSON.stringify(err),
            });
        }
    }
}));
/**
 * @api {post} /api/member/:member_id Delete a member
 * @apiName DeleteMember
 * @apiGroup AccessManagement
 * @apiVersion 1.0.0
 * @apiDescription Delete a member
 */
router.delete('/api/member/:member_id', roleAuth_1.adminRoleAuth, verifyAuth_1.verifyAuth, requireAuth_1.requireAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const member_id = req.params.member_id;
        const result = yield axios_1.default.delete(`${process.env.SERVICE_MEMBER}/member/${member_id}`);
        res.status(200).send({ message: 'Deleted member data successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res.status(err.response.status).send({
                message: 'Error while deleting member data',
                error: err.response.data.error,
            });
        }
        else {
            return res.status(500).send({
                message: 'Error while requesting data',
                error: JSON.stringify(err),
            });
        }
    }
}));
