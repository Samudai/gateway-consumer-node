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
exports.accessRouter = void 0;
const express_1 = __importDefault(require("express"));
const axios_1 = __importDefault(require("axios"));
const requireAuth_1 = require("../../middlewares/requireAuth");
const verifyAuth_1 = require("../../middlewares/verifyAuth");
const router = express_1.default.Router();
exports.accessRouter = router;
/**
 * @api {post} /create Create a new access for roles
 * @apiName CreateAccess
 * @apiGroup Access
 * @apiVersion 1.0.0
 * @apiDescription Create a new access for roles
 */
router.post('/api/access/create', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const accessRoles = req.body.accessRoles;
        const result = yield axios_1.default.post(`${process.env.SERVICE_AMS}/access/create`, { accessRoles });
        res.status(200).json({ message: 'Access created successfully', data: result.data.data });
    }
    catch (err) {
        if (err.response) {
            return res.status(500).send({
                message: 'Error while creating access roles',
                error: err.response.data.error,
            });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
/**
 * @api {get} /getall/:guildId Get all access for roles of a guild
 * @apiName GetAllAccess
 * @apiGroup Access
 * @apiVersion 1.0.0
 * @apiDescription Get all access for roles of a guild
 */
router.get('/api/access/getall/:guildId', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const guildId = req.params.guildId;
        const result = yield axios_1.default.get(`${process.env.SERVICE_AMS}/access/getall/${guildId}`);
        res.status(200).json({ message: 'Access retrieved successfully', data: result.data.data });
    }
    catch (err) {
        if (err.response) {
            return res.status(500).send({
                message: 'Error while getting access roles',
                error: err.response.data.error,
            });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
/**
 * @api {get} /roleId Get all access for roles of a guild
 * @apiName GetAccessByRoleId
 * @apiGroup Access
 * @apiVersion 1.0.0
 * @apiDescription Get all access for roles of a guild
 */
router.get('/api/access/:roleId', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const roleId = req.params.roleId;
        const result = yield axios_1.default.get(`${process.env.SERVICE_AMS}/access/${roleId}`);
        res.status(200).json({ message: 'Access retrieved successfully', data: result.data.data });
    }
    catch (err) {
        if (err.response) {
            return res.status(500).send({
                message: 'Error while getting access roles',
                error: err.response.data.error,
            });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
/**
 * @api {post} /update/:roleId Update access for roles
 * @apiName UpdateAccess
 * @apiGroup Access
 * @apiVersion 1.0.0
 * @apiDescription Update access for roles
 * @apiParam {String} roleId Role id
 */
router.post('/api/access/update/:guildId', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const accessRoles = req.body.accessRoles;
        console.log(accessRoles);
        const result = yield axios_1.default.post(`${process.env.SERVICE_AMS}/access/update/${req.params.guildId}`, { accessRoles });
        res.status(200).json({ message: 'Access updated successfully', data: result.data.data });
    }
    catch (err) {
        if (err.response) {
            return res.status(500).send({
                message: 'Error while updating access roles',
                error: err.response.data.error,
            });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
/**
 * @api {delete} /delete/:guildId/:roleId Delete access for a role in a guild
 * @apiName DeleteAccessForRole
 * @apiGroup Access
 * @apiVersion 1.0.0
 * @apiDescription Delete access for a guild in a role
 */
router.delete('/api/access/delete/:guildId/:roleId', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const guildId = req.params.guildId;
        const roleId = req.params.roleId;
        const result = yield axios_1.default.delete(`${process.env.SERVICE_AMS}/access/delete/${guildId}/${roleId}`);
        res.status(200).json({ message: 'Access deleted successfully', data: result.data.data });
    }
    catch (err) {
        if (err.response) {
            return res.status(500).send({
                message: 'Error while deleting access roles',
                error: err.response.data.error,
            });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
/**
 * @api {delete} /delete/:guildId Delete access for a guild
 * @apiName DeleteAccessForGuild
 * @apiGroup Access
 * @apiVersion 1.0.0
 * @apiDescription Delete access for a guild
 */
router.delete('/api/access/delete/:guildId', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const guildId = req.params.guildId;
        const result = yield axios_1.default.delete(`${process.env.SERVICE_AMS}/access/delete/${guildId}`);
        res.status(200).json({ message: 'Access deleted successfully', data: result.data.data });
    }
    catch (err) {
        if (err.response) {
            return res.status(500).send({
                message: 'Error while deleting access roles',
                error: err.response.data.error,
            });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
/**
 * @api {get} /roles/:guildId Get all discord roles of a guild
 * @apiName GetAllRoles
 * @apiGroup Access
 * @apiVersion 1.0.0
 * @apiDescription Get all discord roles of a guild
 */
router.get('/api/discord/roles/:guildId', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const guildId = req.params.guildId;
        const result = yield axios_1.default.get(`${process.env.SERVICE_DISCORD}/discord/getroles/${guildId}`);
        res.status(200).json({ message: 'Access retrieved successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res.status(500).send({
                message: 'Error while getting discord roles',
                error: err.response.data.error,
            });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
