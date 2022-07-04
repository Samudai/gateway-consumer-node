"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logoutRouter = void 0;
const express_1 = __importDefault(require("express"));
const router = express_1.default.Router();
exports.logoutRouter = router;
/**
 * @api {post} /logout Logout
 * @apiName Logout
 * @apiGroup AccessManagement
 * @apiVersion 1.0.0
 * @apiDescription Logout the user
 */
router.post('/api/member/logout', (req, res) => {
    res.clearCookie('jwt').status(200).send({});
});
